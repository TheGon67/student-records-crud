<?php

require_once __DIR__ . '/../config/db.php';

// Allow POST requests only
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

// Get submitted data
$data = getJsonInput();

$name = trim($data['name'] ?? '');
$course = trim($data['course'] ?? '');
$year_level = filter_var(
    $data['year_level'] ?? null,
    FILTER_VALIDATE_INT
);

// Validate student information
if (
    $name === '' ||
    $course === '' ||
    $year_level === false ||
    $year_level === null ||
    $year_level < 1 ||
    $year_level > 5
) {
    respond([
        'success' => false,
        'message' => 'Please enter valid student information.'
    ], 400);
}

// Insert student into database
try {
    $stmt = $pdo->prepare(
        'INSERT INTO students (name, course, year_level)
         VALUES (?, ?, ?)'
    );

    $stmt->execute([$name, $course, $year_level]);

    // Return successful response
    respond([
        'success' => true,
        'id' => (int) $pdo->lastInsertId()
    ], 201);

} catch (PDOException $e) {
    respond([
        'success' => false,
        'message' => 'Failed to add student.'
    ], 500);
}
