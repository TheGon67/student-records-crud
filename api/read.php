<?php

require_once __DIR__ . '/../config/db.php';

// Allow GET requests only
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

// Get search value
$search = isset($_GET['search']) ? trim($_GET['search']) : '';

try {

    if ($search !== '') {

        $sql = "SELECT * FROM students
                WHERE name LIKE ?
                OR course LIKE ?
                ORDER BY name ASC";

        $stmt = $pdo->prepare($sql);

        $like = '%' . $search . '%';

        $stmt->execute([$like, $like]);

    } else {

        $sql = "SELECT * FROM students ORDER BY name ASC";

        $stmt = $pdo->query($sql);
    }

    $students = $stmt->fetchAll();

    respond([
        'success' => true,
        'data' => $students
    ], 200);

} catch (PDOException $e) {

    error_log($e->getMessage());

    respond([
        'success' => false,
        'message' => 'Failed to fetch student records'
    ], 500);
}
