<?php
// Member 5: Delete feature
require_once '../config/db.php';

// 1. Reject other methods
if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

// 2. Read JSON body
$input = getJsonInput();
$id = isset($input['id']) ? (int) $input['id'] : 0;

// 3. Validate
if ($id <= 0) {
    respond(['success' => false, 'message' => 'Invalid student id'], 400);
}

// 4. Check it exists first
$check = $pdo->prepare('SELECT id FROM students WHERE id = ?');
$check->execute([$id]);
if (!$check->fetch()) {
    respond(['success' => false, 'message' => 'Student not found'], 404);
}

// 5. Delete with prepared statement
$stmt = $pdo->prepare('DELETE FROM students WHERE id = ?');
$stmt->execute([$id]);

respond(['success' => true]);