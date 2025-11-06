<?php

namespace App\Controllers\Api;
use App\Controllers\Validators\UsuarioValidator;

/**
 * controlador q gestiona las acciones de la api de usuario
 */
Class UsuarioController extends Controller{

    // propiedad para guardar la instancia del modelo de usuario.
    private $usuarioModel;
    private $paisModel;
    // propiedad para guardar la instancia del validador de usuario.
    private $validator;
    private $apiService;
    public function __construct(array $config){
        parent::__construct($config);
        $this->usuarioModel = $this->modelo('Usuario');
        $this->paisModel = $this->modelo('Pais');
        $this->validator = new UsuarioValidator();
    }

    /**
     * procesa el registro de un nuevo usuario
     * primero valida los datos y el avatar antes de intentar crear el registro en la base de datos
     */
    public function registrarNuevo(){

        // se llama al metodo de validacion y se le pasan los datos del formulario ($_post) y el archivo ($_files)
        // el '?? null' es para evitar un error si no se envio ninguna foto
        $errors = $this->validator->validarRegistro($_POST, $_FILES['foto'] ?? null);
        
        // si el array de errores no esta vacio, significa q algo fallo en la validacion -- ERROR --
        if (!empty($errors)) {
            $this->responderJson(400, ['success' => false, 'errors' => $errors]);
        }
        
        // se lee el contenido binario de la imagen subida
        $avatarData = file_get_contents($_FILES['foto']['tmp_name']);

        // se crea un hash seguro para la contraseña 
        $contrasenaHash = password_hash(trim($_POST['contrasena']), PASSWORD_DEFAULT);

        /* PREPARAR ID DE PAIS Y NACIONALIDAD */
        $id_pais_nacimiento = $this->obtenerPaisId($_POST['pais'], $this->paisModel);
        $id_nacionalidad = $this->obtenerPaisId($_POST['nacionalidad'], $this->paisModel);

        if ($id_pais_nacimiento === null || $id_nacionalidad === null) {
            $this->responderJson(400, [
                'success' => false, 
                'mensaje' => 'El formato del país o la nacionalidad es incorrecto.'
            ]);
            return; 
        }

        // se preparan los datos para el stored procedure. los datos tienen q coincidir con el nombre q viene en el forms y con los nombres del SP
        $datosParaSp = [
            'pais_nacimiento_id' => $id_pais_nacimiento, 
            'nacionalidad_id'    => $id_nacionalidad, 
            'nombre'             => trim($_POST['nombre']), 
            'apellido_paterno'   => trim($_POST['apellido-paterno']),
            'apellido_materno'   => trim($_POST['apellido-materno']),
            'email'              => trim($_POST['correo']),
            'contrasena'         => $contrasenaHash,
            'genero'             => $_POST['genero'],
            'fecha_nacimiento'   => $_POST['nacimiento']
        ];

        // se manda a llamar el metodo para registrar el usuario
        $resultado = $this->usuarioModel->registrarUsuario($datosParaSp, $avatarData);

        // si exito devuelve true. El exito es lo q devuelve el sp
        if ($resultado->exito) { // -- EXITO --
            $this->responderJson(201, ['success' => true, 'mensaje' => $resultado->mensaje]);
        } else { // -- ERROR --
            // manejo del correo duplicado con mensaje especifico
            /*
             * strpos -> buscar la primera aparicion de una palabra o texto dentro de otra frase mas larga y dice en q posicion la encontro
             * !== false pq devuelve un numero, puede devolver 0 si es la posicion en la q lo encontro, devuelve false solo si no lo encontro 
            */

            if (strpos($resultado->mensaje, 'El correo electronico ya esta registrado') !== false) {
                $this->responderJson(409, ['success' => false, 'errors' => ['correo' => $resultado->mensaje]]);
            }
            $this->responderJson(500, ['success' => false, 'mensaje' =>  $resultado->mensaje]);
        }
    }

    /**
    * Procesa el login de un usuario
    * Valida los datos antes de consultar el modelo
    */
    public function login()
    {
        // se leen los datos del cuerpo de la peticion
        // los datos vienen como json, true para q sea un array asociativo
        $datos = $_POST;        
        //se validan los datos
        $errors = $this->validator->validarLogin($datos);
        
        // si hay errores, se devuelve 400
        if (!empty($errors)) {
            $this->responderJson(400, ['success' => false, 'errors' => $errors]);
        }
        
        // se manda a llamar el metodo para obtener los datos del usuario pasandp su correo
        $resultado_sp = $this->usuarioModel->obtenerDatosLogin($datos['correo']);

        // mensaje generico de error
        $mensajeError = 'El correo electronico o la contraseña son incorrectos.';

        // -- ERROR --
        if (!$resultado_sp || !$resultado_sp->exito) {
            $this->responderJson(401, ['success' => false, 'mensaje' => $mensajeError]);
        }

        // se decodifica la cadena json q devolvio el modelo para tener los datos del usuario
        $datos_usuario = json_decode($resultado_sp->datos);

        // se compara la contrasena enviada por el usuario con el hash guardado en la base de datos
        if (password_verify($datos['contrasena'], $datos_usuario->contrasena)) {  
            $_SESSION['usuario_id'] = $datos_usuario->usuario_id;
            $_SESSION['usuario_nombre'] = $datos_usuario->nombre;
            $_SESSION['usuario_rol'] = $datos_usuario->rol;

            // se prepara una respuesta para el cliente con algunos datos del usuario
            $payload = [
                'success' => true,
                'usuario' => ['nombre' => $datos_usuario->nombre, 'rol' => $datos_usuario->rol]
            ];

            // se envia la respuesta exitosa -- EXITO --
            $this->responderJson(200, $payload);

        } else { // -- ERROR --
            $this->responderJson(401, ['success' => false, 'mensaje' => $mensajeError]);
        }
    }

    /**
     * Cierra la sesion activa del usuario
     * Destruye toda la informacion de la sesion en el servidor.
     */
    public function logout(){

        session_unset(); // elimina las variables de la sesion
        session_destroy(); // destruye la sesion completa

        // -- EXITO --
        $this->responderJson(200, ['success' => true, 'mensaje' => 'Cierre de sesion exitosa']);
    }

    /**
     * Actualiza el perfil del usuario autenticado
     * Puede manejar tanto datos JSON como multipart/form-data para la actualizacion del avatar
     */
    public function actualizarPerfil()
    {
        $idUsuario = $_SESSION['usuario_id'];
        $datos = [];
        $avatarData = null;

        // se revisa el tipo de contenido de la peticion para saber como leer los datos
        if (isset($_SERVER['CONTENT_TYPE']) && strpos($_SERVER['CONTENT_TYPE'], 'multipart/form-data') !== false) {
            // si es 'multipart/form-data', los datos de texto vienen en $_post y los archivos en $_files.
            $datos = $_POST;
            if (isset($_FILES['avatar']) && $_FILES['avatar']['error'] === UPLOAD_ERR_OK) {
                $avatarData = file_get_contents($_FILES['avatar']['tmp_name']);
            }
        } else {
            // si no se asume q los datos vienen como json en el cuerpo de la peticion
            $datos = json_decode(file_get_contents('php://input'), true);
        }

        $datos['avatar'] = $avatarData;
        $datos['usuario_id'] = $idUsuario;

        $id_pais_nacimiento = $this->obtenerPaisId($datos['pais_nacimiento_id'], $this->paisModel);
        $id_nacionalidad = $this->obtenerPaisId($datos['nacionalidad_id'], $this->paisModel);

        if ($id_pais_nacimiento === null || $id_nacionalidad === null) {
            $this->responderJson(400, [
                'success' => false, 
                'mensaje' => 'El formato del país o la nacionalidad es incorrecto.'
            ]);
            return; 
        }

        $datos['nacionalidad_id'] = $id_nacionalidad;
        $datos['pais_nacimiento_id'] = $id_pais_nacimiento;

        $resultado_update = $this->usuarioModel->actualizarUsuario($datos);

        if ($resultado_update && $resultado_update->exito) {
            $this->responderJson(200, ['success' => true, 'mensaje' => '¡perfil actualizado con exito!']);
        } else {
            $mensajeError = $resultado_update->mensaje ?? 'error al actualizar los datos.';
            // se usa el codigo de error especifico para correo duplicado
            $codigoHttp = (strpos($mensajeError, 'correo') !== false) ? 409 : 400;
            $this->responderJson($codigoHttp, ['success' => false, 'mensaje' => $mensajeError]);
        }
    }

    /**
     * baja logica de la cuenta del usuario
     * La sesion se destruye inmediatamente después de confirmar la operacion
     */
    public function eliminarCuenta()
    {
        $idUsuario = $_SESSION['usuario_id'];

        // se llama al metodo del modelo q realiza la baja logica
        $resultado = $this->usuarioModel->desactivarUsuario($idUsuario);

        if ($resultado && $resultado->exito) { // -- EXITO --
            
            // destruye la sesion antes de enviar la respuesta final
            session_unset();
            session_destroy();
            $this->responderJson(200, ['success' => true, 'mensaje' => 'Cuenta eliminada con éxito.']);
        } else { // -- ERROR --
            $this->responderJson(500, ['success' => false, 'mensaje' => 'Hubo un error al intentar eliminar tu cuenta.']);
        }
    }

    /**
     * Sirve el archivo de imagen del avatar del usuario
     */
    public function obtenerAvatar()
    {
        // se limpia cualquier buffer de salida para evitar q se corrompa la imagen.
        if (ob_get_level() > 0) ob_end_clean();

        // se pide al modelo el avatar del usuario actual
        $resultado = $this->usuarioModel->obtenerAvatarPorId($_SESSION['usuario_id']);

        if ($resultado && $resultado->exito) {
            $datos_usuario = json_decode(json: $resultado->datos);
            
            // string Base64 que viene de la bd
            $stringBase64Completo = $datos_usuario->avatar;

            // si tiene un prefijo
            $separador = strpos($stringBase64Completo, ',') !== false ? ',' : ':';
            
            $partes = explode($separador, $stringBase64Completo);

            // solo aggaramos lo ultimo que es el Base64 puro
            $base64Puro = end($partes);
            $avatarBinario = base64_decode($base64Puro);          
            
            // se usa finfo para determinar el tipo de imagen (jpeg, png) a partir de sus datos binarios
            $finfo = finfo_open(FILEINFO_MIME_TYPE);
            $mimeType = finfo_buffer($finfo, $avatarBinario);
            finfo_close($finfo);

            // se envian las cabeceras http correctas para q el navegador sepa q es una imagen
            header("Content-Type: " . $mimeType);
            header('Content-Length: ' . strlen($avatarBinario));
            
            // se imprime el contenido binario de la imagen
            echo $avatarBinario;
        } else { // si no tiene avatar por x razon
            $rutaImagenDefault = ROOT_PATH . '/Public/img/png/invitado.png';
            header('Content-Type: image/png');
            header('Content-Length: ' . filesize($rutaImagenDefault));
            readfile($rutaImagenDefault);
        }
        
        exit();
    }

    /**
     * Summary of forzarLogout
     * PARA DEPURAR NOMAS
     */
    public function forzarLogout()
    {
        session_unset();
        session_destroy();

        // se intenta borrar la cookie de sesion del navegador
        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000,
                $params["path"], $params["domain"],
                $params["secure"], $params["httponly"]
            );
        }

        echo "<h1>Sesion del servidor destruida.</h1>";
        
        $baseUrl = $this->config['app']['base_url'];
        header('Refresh: 2; URL=' . $baseUrl . '/login');
        exit(); 
    }

}

?>  