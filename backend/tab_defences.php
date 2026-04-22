<?php
    include_once 'connect.php';

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
       
        try{
            $sql= mysqli_query($db, "SELECT * FROM `tab3` ORDER BY  date, hour;" );
        }catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }
        $result = array("status" => "OK", "projects" => array());
        foreach ($sql as $row) {
            $rowData = array( 
                "id" =>                 $row["id"], 
                "hour" =>               $row["hour"], 
                "date" =>               $row["date"],
                "studentGroup" =>       $row["student_group"],
                "studentName" =>        $row["student_name"],
                "studentSurname" =>     $row["student_surname"],
                "abstractNumber" =>     $row["abstract_number"],
                "abstractTitle" =>      $row["abstract_title"]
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

            $date = $data->date;
            $begin_hour = $data->begin;
            $end_hour = $data->end;
            $single_duration = $data->duration;

            $time_diff_seconds = strtotime($end_hour) - strtotime($begin_hour);
            $time_diff_minutes = $time_diff_seconds / 60;
            $num_durations = ceil($time_diff_minutes / $single_duration);

            for ($i = 0; $i < $num_durations; $i++) {
                $sql_post = "INSERT INTO `tab3`(`hour`, `date`) 
                VALUES ('$begin_hour',
                        '$data->date')";
                mysqli_query($db, $sql_post);
                $begin_hour = date('H:i:s', strtotime($begin_hour) + ($single_duration * 60));
            }
        }catch (Exception $e) {

            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }

        $sql_retrieve= mysqli_query($db, "SELECT * FROM `tab3` ORDER BY `id` DESC LIMIT $num_durations;");
        $response = array("status" => "OK", "projects" => array());
        foreach ($sql_retrieve as $row) {
            $rowData = array( 
                "id" =>                 $row["id"], 
                "hour" =>               $row["hour"], 
                "date" =>               $row["date"],
                "studentGroup" =>       $row["student_group"],
                "studentName" =>        $row["student_name"],
                "studentSurname" =>     $row["student_surname"],
                "abstractNumber" =>     $row["abstract_number"],
                "abstractTitle" =>      $row["abstract_title"]
            );
            array_push($response["projects"], $rowData);
        }
        header("Content-Type: application/json");
        echo json_encode($response);
        exit();

    }elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
        $json = file_get_contents('php://input');
        $data = json_decode($json); 
        try{
            $sql = "UPDATE `tab3` SET   `student_group`='$data->studentGroup',
                                        `student_name`='$data->studentName',
                                        `student_surname`='$data->studentSurname',
                                        `abstract_title`='$data->abstractTitle',
                                        `abstract_number`='$data->abstractNumber'
                                WHERE `id` = '$data->id'";
            mysqli_query($db, $sql);
        }catch (Exception $e) {
            $response = array('status' => 'error', 'message' => $e->getMessage());
            die( json_encode($response) );
        }

        $data = array(  "status" =>              "OK",
                        "id" =>         $data->id,
                        "hour" =>       $data->hour, 
                        "date" =>         $data->date, 
                        "studentGroup" =>    $data->studentGroup,
                        "studentName" =>    $data->studentName,
                        "studentSurname" => $data->studentSurname,
                        "abstractNumber" =>     $data->abstractNumber,
                        "abstractTitle" => $data->abstractTitle
                    );
        header("Content-Type: application/json");
        echo json_encode($data); 
        exit();
        
    }elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
        $json = file_get_contents('php://input');
        $data = json_decode($json);
        if(!password_verify($data->password, '$2y$10$Uw957YFhlNeaa/MC2bT3jOjmTUf7YCwz.7sXrNX2A33bvgTpBbvta')){
            $response = array('status' => 'error', 'message' => 'Грешка: Невалидна парола!');
            echo json_encode($response);
            exit();
        }
        try{      
            $sql = "DELETE FROM `tab3` WHERE `id` = '$data->id'";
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