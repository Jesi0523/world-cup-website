<?php
/*voy a hacer el commit, en español, ayudame a hacerlo, cambiamos el wrapp del bd, hice lo de los dropdown con los apis, y pues esta */

namespace App\Controllers\Api;
use App\Controllers\Controller as ControllerPrincipal;

class Controller extends ControllerPrincipal {

    protected $config;
    public function __construct(array $config){
        parent::__construct($config);
        header('Content-Type: application/json');
    }

}

?>