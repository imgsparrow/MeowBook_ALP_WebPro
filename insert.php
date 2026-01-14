<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

// Koneksi ke database
$host = "localhost";
$user = "root";      
$password = "";      
$dbname = "DBMewbook";

$conn = new mysqli($host, $user, $password, $dbname);

/// Cek koneksi
if ($conn->connect_error) {
    die("Koneksi gagal: " . $conn->connect_error);
}

// Ambil data dari form
$name = $_POST['name'];
$email = $_POST['email'];
$phone = $_POST['phone'];
$date   = $_POST['visit_datetime'];
$guests = $_POST['guests'];

$sql = "INSERT INTO reservations 
        (name, email, phone, visit_datetime, guests)
        VALUES (?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("ssssi", $name, $email, $phone, $date, $guests);

if ($stmt->execute()) {
    echo "Data berhasil masuk database!";
} else {
    echo "Error: " . $stmt->error;
}
