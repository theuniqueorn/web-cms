<?php
    include_once 'connect.php';
    if ($_SERVER['REQUEST_METHOD'] === 'POST') { 
        $del = "DELETE FROM projects";
        $sql = mysqli_query($db, $del);
    }
?>