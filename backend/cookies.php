<?php
    include_once 'connect.php';

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        //var_dump($_COOKIE["sid"]);
        $value="";
        if (!isset($_COOKIE["sid"])) {
            $value = makeRandomString(20);
            setcookie("sid", $value);
            $_COOKIE["sid"] = $value;
        }
        
        $json = file_get_contents('php://input');
        $data = json_decode($json);
        $currCookie = $_COOKIE["sid"];
        //var_dump($currCookie);

        $sql = "SELECT *
                FROM `cookies`
                WHERE `cookie` LIKE '%{$currCookie}%'";
        $request = mysqli_query($db, $sql);
        $resp = mysqli_fetch_assoc($request);
        if($resp == NULL){
            $response = array('status' => 'error', 'code' => 401);
            die( json_encode($response) );
        }else{
            $response = array('status' => 'OK');
            echo json_encode($response);
            exit();
        }
    }elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        
        $json = file_get_contents('php://input');
        $data = json_decode($json);

        if(!password_verify($data->password, '$2y$10$Uw957YFhlNeaa/MC2bT3jOjmTUf7YCwz.7sXrNX2A33bvgTpBbvta')){
            $response = array('status' => 'error', 'message' => 'Грешка: Невалидна парола!');
            echo json_encode($response);
            exit();
        }
        $currCookie = $_COOKIE["sid"];
        $sql=  "INSERT INTO `cookies`( `cookie`) VALUES ('$currCookie');";
        mysqli_query($db, $sql);
        $response = array('status' => 'OK');
        echo json_encode($response);
        exit();
    }





?>