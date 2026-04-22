<?php
    include_once 'connect.php';

    /*function crashIfNotAdmin($db){
        $sql = "SELECT *
                FROM `cookies`
                WHERE `cookie` LIKE '%{$_COOKIE["sid"]}%'";
        $request = mysqli_query($db, $sql);
        $resp = mysqli_fetch_assoc($request);
        if($resp == NULL){
            $response = array('status' => 'error', 'code' => 401);
            die( json_encode($response) );
        }
    }*/

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        try{
            $sql= mysqli_query($db, "SELECT * FROM `tab1`;" );
        }catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }
        $result = array("status" => "OK", "projects" => array());
        foreach ($sql as $row) {
            $rowData = array( 
                "status"=>               $row["status"],
                "projectNumber" =>       $row["projectNumber"], 
                "projectName" =>         $row["name"], 
                "exampleResources" =>    $row["exampleResources"],
                "studentResources" =>    $row["studentResources"],
                "contentPresentation" => $row["contentPresentation"],
                "contentExamples" =>     $row["contentExamples"],
                "summaryPresentation" => $row["summaryPresentation"],
                "keywords" =>            $row["keywords"],
                "comments" =>            $row["comments"]
            );
            array_push($result["projects"], $rowData);
        }
        header("Content-Type: application/json");
        
        echo json_encode($result);
        exit();

    } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        try{
            $json = file_get_contents('php://input');
            $data = json_decode($json);
                    
            $sql = "INSERT INTO `tab1`(`status`,`projectNumber`, `name`, `exampleResources`, `studentResources`, `contentPresentation`, `contentExamples`, `summaryPresentation`, `keywords`, `comments`) 
            VALUES ('$data->status',
                    '$data->projectNumber',
                    '$data->projectName',
                    '$data->exampleResources',
                    '$data->studentResources',
                    '$data->contentPresentation',
                    '$data->contentExamples',
                    '$data->summaryPresentation',
                    '$data->keywords',
                    '$data->comments')";
            mysqli_query($db, $sql);
        }catch (Exception $e) {

            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }
        $data = array("status" => "OK");

        header("Content-Type: application/json");
        echo json_encode($data);
        exit();
        

    }elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') { 
           
        $json = file_get_contents('php://input');
        $data = json_decode($json);    
        try{
            $sql = "UPDATE `tab1` SET `studentResources`='$data->studentResources',
                                    `contentPresentation`='$data->contentPresentation',
                                    `contentExamples`='$data->contentExamples',
                                    `summaryPresentation`='$data->summaryPresentation',
                                    `keywords`='$data->keywords',
                                    `comments`='$data->comments'
                                WHERE `projectNumber` = '$data->projectNumber'";
            mysqli_query($db, $sql);
        }catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }

        $data = array("status" => "OK");
        header("Content-Type: application/json");
        echo json_encode($data);
        exit();

    }elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
        crashIfNotAdmin($db);
        
        $json = file_get_contents('php://input');
        $data = json_decode($json);
        try{      
            $sql = "DELETE FROM `tab1` WHERE `projectNumber` = '$data->projectNumber'";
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