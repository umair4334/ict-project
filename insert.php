<?php
// ICT Lab 11 — insert.php: Server-side validation and prepared statement INSERT into MySQL

// Step 1: Connect to MySQL (use 3308 on lab PCs, or 3306 if your XAMPP uses the default port)
$conn = new mysqli("localhost", "root", "", "user_system", 3308);

// Step 2: Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Ensure this script is accessed via POST form submission
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    $conn->close();
    die("Please submit the form from <a href='contact.html'>contact.html</a>.");
}

// Step 3: Get and check the data (server-side validation)
$id    = trim($_POST["id"] ?? "");
$name  = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");

if (!ctype_digit($id) || (int)$id < 1 || strlen($name) < 3 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $conn->close();
    die("Invalid data. Please go back and correct the form. <a href='contact.html'>Back to Contact Form</a>");
}

// Step 4: Prepared statement: the data cannot change the SQL (prevents SQL injection)
$stmt = $conn->prepare("INSERT INTO users (id, name, email) VALUES (?, ?, ?)");
$idInt = (int)$id;
$stmt->bind_param("iss", $idInt, $name, $email);

// Step 5: Run it
if ($stmt->execute()) {
    echo "<h2>Record inserted successfully!</h2>";
    echo "<p><a href='contact.html'>Add another user</a> | <a href='display.php'>View all saved records</a></p>";
} else {
    echo "<h2>Error:</h2>";
    echo "<p>" . htmlspecialchars($stmt->error) . "</p>";
    echo "<p><a href='contact.html'>Back to Contact Form</a></p>";
}

$stmt->close();
$conn->close();
?>
