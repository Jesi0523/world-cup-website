<?php
namespace App\Services;

class ApiFootballService {
    
    private $apiConfig;

    public function __construct(array $apiConfig) {
        $this->apiConfig = $apiConfig;
    }

    /**
     * Llama a un endpoint de la API de Football y devuelve la respuesta
     *
     * @param string $endpoint La ruta a consultar (ej. 'countries')
     * @return array|null El array de la llave response o null si falla.
     */
    public function llamarApi($endpoint)
    {
        $url_completa = $this->apiConfig['base_url'] . $endpoint;
        $apiCurl = curl_init($url_completa);

        curl_setopt($apiCurl, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($apiCurl, CURLOPT_HTTPHEADER, [
            'x-apisports-key: ' . $this->apiConfig['headers']['x-apisports-key']
        ]);

        $respuestaJson = curl_exec($apiCurl);
        $respuestaCode = curl_getinfo($apiCurl, CURLINFO_HTTP_CODE);
        curl_close($apiCurl);

        if ($respuestaCode == 200) {
            $datos = json_decode($respuestaJson, true);
            if (isset($datos['response'])) {
                return $datos['response'];
            }
        }
        
        error_log('Error llamando a la API (Code: ' . $respuestaCode . ') en: ' . $endpoint);
        return null;
    }

    public function obtenerPaisesParaDropdown()
    {
        $paises_crudos = $this->llamarApi('countries');

        if ($paises_crudos === null) {
            return null;
        }

        $paises_formateados = [];
        foreach ($paises_crudos as $pais) {
            if (isset($pais['name']) && isset($pais['code'])) {
                $paises_formateados[] = [
                    'nombre' => $pais['name'],
                    'codigo' => $pais['code'],
                ];
            }
        }

        return $paises_formateados;
    }

    public function obtenerCiudadesPorPaises(array $nombrePaises){
        error_reporting(0);
        foreach($nombrePaises as $nombrePais){
            $endpoint = 'venues?country='.urlencode($nombrePais);
            $venues = $this->llamarApi($endpoint);
            
            if($venues !== null){
                foreach($venues as $venue){
                    if (isset($venue['city']) && !empty($venue['city'])) {
                        $todasLasCiudades[$venue['city']] = [
                            'ciudad' => $venue['city'],
                            'pais' => $nombrePais 
                        ];
                    }
                }
            }
        }

        if (empty($todasLasCiudades)) {
            return []; 
        }

        //  evitar duplicados y ordenamos
        $ciudadesUnicas = array_unique($todasLasCiudades);
        sort($ciudadesUnicas); // alfabeticamente

        return array_values($todasLasCiudades);
    }

    public function obtenerEstadiosPorCiudades(array $nombreCiudades)
{
    $todosLosEstadios = []; 

    foreach($nombreCiudades as $nombreCiudad){
        $partes = explode('|', $nombreCiudad);
        $ciudad = $partes[0]; 

        $endpoint = 'venues?city='.urlencode($ciudad);
        $venues = $this->llamarApi($endpoint);
        
        if($venues !== null){
            foreach($venues as $venue){
                if (isset($venue['id']) && isset($venue['name']) && isset($venue['country']) && !empty($venue['name'])) {
                    $todosLosEstadios[$venue['id']] = [
                        'id' => $venue['id'],
                        'nombre' => $venue['name'], 
                        'pais' => $venue['country'],
                        'ciudad' => $venue['city'],
                    ];
                }
            }
        }
    }

    if (empty($todosLosEstadios)) {
        return []; 
    }

    return array_values($todosLosEstadios);
}

}