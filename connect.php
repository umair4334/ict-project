<?php
// ICT Lab 11 — connect.php: Tests the MySQL connection (Port 3308 on lab PCs, 3306 default)

$connection = mysqli_connect("localhost", "root", "", "user_system", 3308);

if (!$connection) {
    echo "Connection failed! " . mysqli_connect_error();
} else {
    echo "Connection successful!";
    mysqli_close($connection);
}
?>
