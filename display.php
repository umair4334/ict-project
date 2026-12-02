<?php
// ICT Lab 11 — display.php: Displays all saved records from the users table

$conn = new mysqli("localhost", "root", "", "user_system", 3308);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$result = $conn->query("SELECT id, name, email FROM users ORDER BY id ASC");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Saved Users</title>
  <link rel="stylesheet" href="first.css">
</head>
<body>

  <nav class="top-nav">
    <a href="index.html">Home (DOM Tasks)</a>
    <a href="second.html">DOM Practice</a>
    <a href="calculator.html">Calculator</a>
    <a href="contact.html">Contact Form</a>
    <a href="display.php" class="active">Saved Records</a>
  </nav>

  <section class="card">
    <h2>Saved Records (users)</h2>
    <?php
    if ($result && $result->num_rows > 0) {
        echo "<table border='1' cellpadding='6' style='border-collapse:collapse;width:100%;'>";
        echo "<tr style='background:#1e3a8a;color:#fff;'><th>ID</th><th>Name</th><th>Email</th></tr>";
        while ($row = $result->fetch_assoc()) {
            echo "<tr>";
            echo "<td>" . htmlspecialchars((string)$row["id"]) . "</td>";
            echo "<td>" . htmlspecialchars($row["name"]) . "</td>";
            echo "<td>" . htmlspecialchars($row["email"]) . "</td>";
            echo "</tr>";
        }
        echo "</table>";
    } else {
        echo "<p>No records found yet. Submit a user via the <a href='contact.html'>Contact Form</a>.</p>";
    }
    $conn->close();
    ?>
  </section>

</body>
</html>
