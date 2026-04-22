<?php
    include_once 'connect.php';
    if ($_SERVER['REQUEST_METHOD'] === 'GET') { 
        $json = file_get_contents('php://input');
        $data = json_decode($json);    
        try{
            $sql = "SELECT `checked` FROM `admin`;";

            $request = mysqli_query($db, $sql);
            $resp = mysqli_fetch_assoc($request);

        }catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }

        $data = array("status" => "OK", "value" => $resp["checked"]);
        header("Content-Type: application/json");
        echo json_encode($data);
        exit();

    }elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {  
        crashIfNotAdmin($db);  
        $json = file_get_contents('php://input');
        $data = json_decode($json);
        try{
            $sql = "UPDATE `admin` SET `checked`='$data->value';";
            mysqli_query($db, $sql);

        }catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }

        $data = array("status" => "OK");
        header("Content-Type: application/json");
        echo json_encode($data);
        exit();
    }






?>