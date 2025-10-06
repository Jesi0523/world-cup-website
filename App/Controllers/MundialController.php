<?php
namespace App\Controllers;

class MundialController extends Controller 
{
    private $mundialModel;
    public function __construct()
    {
        $this->mundialModel = $this->modelo('Mundial');
    }
    public function index()
    {
        $this->vista('Mundiales/Index');
    }
}
?>