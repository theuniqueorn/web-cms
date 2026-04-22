<?php
    include_once 'connect.php';
        
    if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
        $json = file_get_contents('php://input');
        $data = json_decode($json);
        try{      
            $sql = "UPDATE `tab3` SET   `student_group`=NULL,
                                        `student_name`=NULL,
                                        `student_surname`=NULL,
                                        `abstract_title`=NULL,
                                        `abstract_number`=NULL
                                        WHERE `id` = '$data->id'";
            mysqli_query($db, $sql);
        } catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }
        try {
            $sql_get = "SELECT * FROM `tab3` WHERE id = '$data->id'";
            $element = mysqli_query($db, $sql_get);
        }
        catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }


        $data = array(  "status" => "OK", 
                        "id" =>         $data->id,
                        "hour" =>       $data->hour, 
                        "date" =>         $data->date, 
                        "studentGroup" =>    $data->studentGroup,
                        "studentName" =>    $data->studentName,
                        "studentSurname" => $data->studentSurname,
                        "abstractNumber" =>     $data->abstractNumber,
                        "abstractTitle" => $data->abstractTitle);

        header("Content-Type: application/json");
        echo json_encode($data);
        exit();        
    }
?>