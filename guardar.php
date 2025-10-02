<?php 
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, OPTIONS');

// Manejar preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Solo permitir POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido']);
    exit;
}

require __DIR__ . '/db.php';

$input = json_decode(file_get_contents('php://input'), true);

if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'JSON inválido']);
    exit;
}

$nombre = trim($input['nombre'] ?? '');
$email = trim($input['email'] ?? '');
$mensaje = trim($input['mensaje'] ?? '');

if(empty($nombre) || empty($email) || empty($mensaje)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Faltan campos requeridos']);
    exit;
}

try {
    $stmt = $mysqli->prepare('INSERT INTO contactos (nombre, email, mensaje) VALUES (?, ?, ?)');
    
    if(!$stmt){
        throw new Exception("Error en prepare: " . $mysqli->error);
    }
    
    $stmt->bind_param('sss', $nombre, $email, $mensaje);
    
    if($stmt->execute()){
        $insert_id = $stmt->insert_id;
        echo json_encode(['ok' => true, 'id' => $insert_id, 'message' => 'Contacto guardado exitosamente']);
    } else {
        throw new Exception("Error en execute: " . $stmt->error);
    }
    
    $stmt->close();
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => $e->getMessage()]);
} finally {
    if (isset($mysqli)) {
        $mysqli->close();
    }
}
?>




