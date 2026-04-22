<?php
    include_once 'connect.php';
    //$passwords = array();
    if ($_SERVER['REQUEST_METHOD'] === 'PUT'){
        $json = file_get_contents('php://input');
        $add_student = json_decode($json);
        
        try{
            $hashedPassword = password_hash($add_student->password, PASSWORD_BCRYPT);
            $add_st = "UPDATE `projects` 
                        SET 
                        `studentID`='$add_student->studentID',
                        `studentName`='$add_student->st_name',
                        `password` = '$hashedPassword'
                        WHERE (`projectID` = '$add_student->projectID')";
            mysqli_query($db, $add_st);
        }catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }
        $data = array("status" => "OK");            
        header("Content-Type: application/json");
        echo json_encode($data);
        exit();
    }elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE'){
        $json = file_get_contents('php://input');
        $add_student = json_decode($json);
        $result = mysqli_query($db,
                            "SELECT `password` FROM `projects` 
                                WHERE `projectID` = '$add_student->projectID'");
        $row = mysqli_fetch_assoc($result);
        
        try{
            if(!password_verify($add_student->password, $row["password"])){
                $response = array('status' => 'error', 'message' => 'Invalid password!');
                die( json_encode($response) );
            }
            $del_st = "UPDATE `projects` 
                        SET 
                        `studentID`='',
                        `studentName`='',
                        `password`=''
                        WHERE `projectID` = '$add_student->projectID'";
            mysqli_query($db, $del_st);
            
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