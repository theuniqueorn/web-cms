<?php
    include_once 'connect.php';
    
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $sql_data = "SELECT * from `projects`";
        $sql = mysqli_query($db, $sql_data);
        $result = array();
        foreach ($sql as $row) {
            $row_table = array(
                                "projectID" => $row["projectID"], 
                                "name" => $row["name"],
                                "description" => $row["description"], 
                                "s1" => $row["s1"],
                                "s2" => $row["s2"], 
                                "s3" => $row["s3"],
                                "integration" => $row["integration"], 
                                "requirement" => $row["requirement"],
                                "comment" => $row["comment"],
                                "studentID" => ($row["studentID"]==NULL) ? ("") : ($row["studentID"]),
                                "studentName" => ($row["studentName"]==NULL ) ? ("") : ($row["studentName"])
                            );
            array_push($result, $row_table);
        }
        header("Content-Type: application/json");
        echo json_encode($result);
        exit();
    } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {

        $json = file_get_contents('php://input');
        $new_project = json_decode($json);
        
        try{

            $add_pr = "INSERT INTO projects(`projectID`, `name`, `description`, `s1`, 
            `s2`, `s3`, `integration`,  `requirement`, `comment`, `studentID`, `studentName`)
            VALUES (
                '$new_project->projectID', 
                '$new_project->name', 
                '$new_project->description',
                '$new_project->s1', 
                '$new_project->s2', 
                '$new_project->s3', 
                '$new_project->integration', 
                '$new_project->requirement', 
                '$new_project->comment',
                '$new_project->studentID',
                '$new_project->studentName'
                );";
            mysqli_query($db, $add_pr);
            
        }catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }
        
        $data = array("status" => "OK");

        header("Content-Type: application/json");
        echo json_encode($data);
        exit();
        
    }elseif ($_SERVER['REQUEST_METHOD'] === 'PUT'){
        $json = file_get_contents('php://input');

        $update_project = json_decode($json);
        //var_dump($update_project);
        try{
            $sql = "UPDATE `projects` 
                                SET `description`='$update_project->description',
                                    `s1`='$update_project->s1',
                                    `s2`='$update_project->s2',
                                    `s3`='$update_project->s3',
                                    `integration`='$update_project->integration',
                                    `requirement`='$update_project->requirement',
                                    `comment`='$update_project->comment'
                                WHERE `projectID` = '$update_project->projectID';";

            mysqli_query($db,$sql);
        }catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }
        $data = array('status' => 'OK');

        header("Content-Type: application/json");
        echo json_encode($data);
        exit();  
    }elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') { 
        $del = "DELETE FROM projects";
        $sql = mysqli_query($db, $del);
    }
    
?>