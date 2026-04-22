<?php
    include_once 'connect.php';
    if ($_SERVER['REQUEST_METHOD'] === 'GET') { 
        crashIfNotAdmin($db);   
        try{
            $sql= mysqli_query($db, "SELECT * FROM `tab1` WHERE `status` = 'Pending';" );
        }catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }
        $result = array("reqStatus" => "OK", "projects" => array());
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
        //var_dump($result);
        
        echo json_encode($result);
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
    }elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {    
        crashIfNotAdmin($db);
        $json = file_get_contents('php://input');
        $data = json_decode($json);    
        //var_dump($data);
        try{
            $sql = "UPDATE `tab1` SET `status`='OK'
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

    }

?>