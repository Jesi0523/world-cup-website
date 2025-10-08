<?php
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