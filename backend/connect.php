<?php

$n=10;
function makeRandomString($n) {
    $characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    $randomString = '';
 
    for ($i = 0; $i < $n; $i++) {
        $index = rand(0, strlen($characters) - 1);
        $randomString .= $characters[$index];
    }
 
    return $randomString;
}
function crashIfNotAdmin($db){
    $value="";
    if (!isset($_COOKIE["sid"])) {
        $value = makeRandomString(20);
        setcookie("sid", $value);
        $_COOKIE["sid"] = $value;
    }
    $sql = "SELECT *
            FROM `cookies`
            WHERE `cookie` LIKE '%{$_COOKIE["sid"]}%'";
    $request = mysqli_query($db, $sql);
    $resp = mysqli_fetch_assoc($request);
    if($resp == NULL){
        $response = array('status' => 'error', 'code' => 401);
        die( json_encode($response) );
    }
}

$user = 'root';
$pass = '';
$db = 'testdb';

$db = new mysqli('localhost', $user, $pass, $db) or die("Unable to connect");
mysqli_query($db, "SET GLOBAL sql_mode ='NO_ZERO_IN_DATE,NO_ZERO_DATE,NO_ENGINE_SUBSTITUTION,STRICT_TRANS_TABLES,STRICT_ALL_TABLES';");
?>