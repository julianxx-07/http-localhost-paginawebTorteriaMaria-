<?php
// Conexión a la base de datos MySQL 
$host = "localhost";
$user = "root";
$password = "";
$dbname = "torteríabasededatos";
//$puerto = 3306; 

// Crear conexión
$mysqli = new mysqli($host, $user, $password, $dbname);//$puerto); 

// Verificar conexión
if ($mysqli->connect_error) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Error de conexión: ' . $mysqli->connect_error]);
    exit;
}
?>
