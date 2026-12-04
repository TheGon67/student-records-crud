<?php
require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

$search = isset($_GET['search']) ? trim($_GET['search']) : '';

try {
    if ($search !== '') {
        $sql = "SELECT * FROM students
                WHERE student_no LIKE :search
                   OR full_name LIKE :search
                   OR course LIKE :search
                ORDER BY id DESC";
        $stmt = $pdo->prepare($sql);
        $like = '%' . $search . '%';
        $stmt->execute([':search' => $like]);
    } else {
        $sql = "SELECT * FROM students ORDER BY id DESC";
        $stmt = $pdo->query($sql);
    }

    $students = $stmt->fetchAll();

    respond([
        'success' => true,
        'data' => $students
    ], 200);
} catch (PDOException $e) {
    respond([
        'success' => false,
        'message' => 'Failed to fetch student records'
    ], 500);
}