<?php
// Member 4: Update feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input  = getJsonInput();
$id     = $input['id'] ?? null;
$name   = $input['name'] ?? '';
$course = $input['course'] ?? '';
$year   = $input['year_level'] ?? null;

$stmt = $pdo->prepare('UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?');
$stmt->execute([$name, $course, $year, $id]);
respond(['success' => true]);