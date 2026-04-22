let load_file = "tsv3.tsv";
let file_export = "projects.csv";
let tab_projects_php = "./../backend/tab_projects.php";
let add_student_php = "./../backend/add_student.php";
let cookies = "./../backend/cookies.php";
let import_export_project = "./../backend/import_export_projects.php";
let del_table_php = "./../backend/delete_table.php";

function update_project(data){

    document.getElementById("project_number_update").value = data.projectID;
    document.getElementById("project_name_update").value = data.name;
    document.getElementById("description_update").value = data.description;
    document.getElementById("st1_update").value = data.s1;
    document.getElementById("st2_update").value = data.s2;
    document.getElementById("st3_update").value = data.s3;
    document.getElementById("integration_update").value = data.integration;
    document.getElementById("requirements_update").value = data.requirement;
    document.getElementById("comments_update").value = data.comment;
    document.getElementById("st_id_update").value = data.studentID;
    document.getElementById("st_name_update").value = data.studentName;

    var update_modal_pr = document.getElementById("update_modal_pr");
    update_modal_pr.style.display="block";

}

function delete_table(){
    let table = document.getElementById("projects_table");
    while (table.rows.length > 0) {
        table.deleteRow(0);
    }
}

async function get_projects(){
    const response = await fetch(tab_projects_php,{
        method: "GET"
    });

    let projects = await response.json();
    for (let project of projects) { 
        add_new_line(project);
     //   console.log(project);
    }
}

function add_new_line(data){
     
    let table = document.getElementById("projects_table");
    let row = document.createElement("tr");
    row.id = `r${data.projectID}`;
    //console.log(data);
    let rowInner = "";
    rowInner = `
        <td class="pID">${data.projectID}</td>
        <td class="pName">${data.name}</td>
        <td class="pDescription">${data.description}</td>
        <td class="pS1">${data.s1}</td>
        <td class="pS2">${data.s2}</td>
        <td class="pS3">${data.s3}</td>
        <td class="pIntegration">${data.integration}</td>
        <td class="pRequirement">${data.requirement}</td>
        <td class="pComment">${data.comment}</td>
        <td class="pStudentID">${data.studentID}</td>
        <td class="pSudentName">${data.studentName}</td>
        `;
        
    row.innerHTML = rowInner;    

    table.appendChild(row);

    row.onclick = () => {
        update_project(data);
    };
   
}

window.onload = function() {
    get_projects();

    var modal_p = document.getElementById("modal_pr");
    var modal_s = document.getElementById("modal_st");
    var modal_u = document.getElementById("update_modal_pr");
    var submit_p = document.getElementById("submit_pr");
    var submit_s = document.getElementById("submit_st");
    var submit_u = document.getElementById("submit_update");
    var btn_p = document.getElementById("add_pr_button");
    var btn_s = document.getElementById("add_st_button");
    var close_p = document.getElementById("close_p");
    var close_s = document.getElementById("close_st");
    var close_u = document.getElementById("close_update");
    
    let errors = [];

    btn_p.onclick = function() {
        modal_p.style.display = "block";
        for(const el of document.querySelectorAll('#modal_pr input, #modal_pr textarea')) el.value = '';
    }
    close_p.onclick = function() {
        modal_p.style.display = "none";
    }
    btn_s.onclick = function() {
        for(const el of document.querySelectorAll('#modal_st input, #modal_st textarea')) el.value = '';
        modal_s.style.display = "block";
    }
    submit_s.onclick = function() {
        modal_s.style.display = "none";
    }
    close_s.onclick = function() {
        modal_s.style.display = "none";
    }
    submit_u.onclick = function() {
        modal_u.style.display = "none";
    }
    close_u.onclick = function() {
        modal_u.style.display = "none";
    }

    submit_p.addEventListener("click", async function(event) {
        event.preventDefault();
            
        const field_data = {
            projectID: document.getElementById("project_number").value,
            name: document.getElementById("project_name").value,
            description: document.getElementById("description").value,
            s1: document.getElementById("st1").value,
            s2: document.getElementById("st2").value,
            s3: document.getElementById("st3").value,
            integration: document.getElementById("integration").value,
            requirement: document.getElementById("requirements").value,
            comment: document.getElementById("comments").value,
            studentID: document.getElementById("studentID").value,
            studentName: document.getElementById("studentName").value
        }

        if (isNaN(field_data.projectID)){
            errors.push("Грешка: Номерът на проект трябва да е число!");
        }
        if (field_data.name == ""){
            errors.push("Въведете тема!");
        } 
        if (field_data.studentID == ""){
            errors.push("Въведете вашия ФН!"); 
        }
        if (field_data.studentName == ""){
            errors.push("Въведете Вашето име!");
        }

        if (errors.length == 0){
            const response = await fetch(tab_projects_php,{
                    method: "POST",
                    body: JSON.stringify(field_data)
            });

            const data = await response.json();
            if(data.status == "OK"){
                add_new_line(field_data);
                modal_p.style.display = "none";
            }else{
                console.log(data.message);
            }
        }else{
            alert(errors);
            errors = [];
        }
    });

    document.getElementById("unsubscribe").addEventListener("click", async function(event) {
        event.preventDefault();
        let inputPass = prompt("Въведи паролата, за да се отпишеш");
        const field_data = {
            projectID: document.getElementById("project_number_update").value,
            password: inputPass
        }
        const response = await fetch(add_student_php, {
            method: 'DELETE',
            body: JSON.stringify(field_data)
        });

        const data = await response.json();
        console.log(data);
        if(data.status == "OK"){
            document.querySelector(`#r${field_data.projectID} .pStudentID`).innerText = "";
            document.querySelector(`#r${field_data.projectID} .pSudentName`).innerText = "";
        }
        update_modal_pr.style.display = "none";

    });
    submit_s.addEventListener("click", async function(event) {
        event.preventDefault();
        let inputPass = prompt("Въведи парола, с която можеш да се отпишеш от проекта!");
        let field_data = {
            projectID: document.getElementById("st_pr").value,
            studentID: document.getElementById("st_id").value,
            st_name: document.getElementById("st_name").value,
            password: inputPass
        }
        
        const response_get = await fetch(tab_projects_php,{
            method: "GET",
        });
        let check_project = await response_get.json();
        
        for (let p of check_project){
            if (p.studentName != "" && p.projectID == field_data.projectID){
                alert("Тази тема е заета! Изберете друга!");
                return;
            }
        }
    
        console.log("Izprashtam:");
        console.log(field_data);



        const response = await fetch(add_student_php,{
                method: "PUT",
                body: JSON.stringify(field_data)
        });
        
        console.log("poluchavam:");
        console.log(response);


        const data = await response.json();
        //console.log(data);
        if(data.status === "OK"){
            document.querySelector(`#r${field_data.projectID} .pStudentID`).innerText = field_data.studentID;
            document.querySelector(`#r${field_data.projectID} .pSudentName`).innerText = field_data.st_name;
        }
    
    });

    submit_u.addEventListener("click", async function(event) {
    event.preventDefault();

    
    let field_data = {
        projectID: document.getElementById("project_number_update").value,
        name: document.getElementById("project_name_update").value,
        description: document.getElementById("description_update").value,
        s1: document.getElementById("st1_update").value,
        s2: document.getElementById("st2_update").value,
        s3: document.getElementById("st3_update").value,
        integration: document.getElementById("integration_update").value,
        requirement: document.getElementById("requirements_update").value,
        comment: document.getElementById("comments_update").value,
        studentID: document.getElementById("st_id_update").value,
        st_name: document.getElementById("st_name_update").value
    }
    
    
    const response = await fetch(tab_projects_php,{
            method: "PUT",
            body: JSON.stringify(field_data)
    });

    const data = await response.json();

    console.log(data);
    if(data.status === "OK"){

        document.querySelector(`#r${field_data.projectID} .pDescription`).innerText = field_data.description;
        document.querySelector(`#r${field_data.projectID} .pS1`).innerText = field_data.s1;
        document.querySelector(`#r${field_data.projectID} .pS2`).innerText = field_data.s2;
        document.querySelector(`#r${field_data.projectID} .pS3`).innerText = field_data.s3;
        document.querySelector(`#r${field_data.projectID} .pIntegration`).innerText = field_data.integration;
        document.querySelector(`#r${field_data.projectID} .pRequirement`).innerText = field_data.requirement;
        document.querySelector(`#r${field_data.projectID} .pComment`).innerText = field_data.comment;

        document.querySelector(`#r${field_data.projectID}`).onclick = (ev) => {
            update_project(field_data);
        };
    }

});

// ---------------------------------------------------------------------------

    // Export table to a csv file

    document.getElementById("download").onclick = function export_table_to_csv() {
        var csv = [];
        var rows = document.querySelectorAll("table tr");
        for (var i = 0; i < rows.length; i++) {
            var row = [];
            var cols = rows[i].querySelectorAll("td, th");
            for (var j = 0; j < cols.length; j++) 
                row.push('"' + cols[j].innerText + '"');
            csv.push(row.join(";"));        
        }
        download_csv(csv.join("\n"), file_export);
    }


    // Load a csv file
    
    document.getElementById("load").onclick = async function get_pr_from_csv(){
            
            delete_table();
            const response2 = await fetch(tab_projects_php,{
                method: "DELETE"
            });

            const response = await fetch(load_file,{
                method: "GET"
            });
            let p = await response.text();
           
            csv_string_to_table(p);
            
    }
    
    const tabs = document.querySelectorAll('.tab');

        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                tabs.forEach(t => {
                    t.style.color = '#fff';
                t.style.backgroundColor = 'transparent';
                t.style.padding = '0 20px';
                });
                this.style.color = '#333';
                this.style.backgroundColor = '#fff';
                this.style.padding = '15px 20px';
            });
        });
} 

function download_csv(csv, file) {
    var csv_file;
    var download_link;
    csv_file = new Blob([csv], {type: "text/csv"});
    download_link = document.createElement("a");
    download_link.download = file;
    download_link.href = window.URL.createObjectURL(csv_file);
    download_link.style.display = "none";
    document.body.appendChild(download_link);
    download_link.click();
}
    
    
async function csv_string_to_table(csv_string) {
    var rows = csv_string.split(/\r?\n|\r/);
    
    for (let row of rows){
        var columns = row.split('\t');
      
        let object = {
            projectID: columns[0].replace(/(^"|"$)/g, ''),
            name: columns[1].replace(/(^"|"$)/g, ''),
            description: columns[2].replace(/(^"|"$)/g, ''),
            s1: columns[3].replace(/(^"|"$)/g, ''),
            s2: columns[4].replace(/(^"|"$)/g, ''),
            s3: columns[5].replace(/(^"|"$)/g, ''),
            integration: columns[6].replace(/(^"|"$)/g, ''),
            requirement: columns[7].replace(/(^"|"$)/g, ''),
            comment: columns[8].replace(/(^"|"$)/g, ''),
            studentID: columns[9].replace(/(^"|"$)/g, ''),
            studentName: columns[10].replace(/(^"|"$)/g, '')
        };
        
        const response = await fetch(tab_projects_php,{
            method: "POST",
            body: JSON.stringify(object)
        });

        let data = response.json();
        console.log(data.status);
            
        add_new_line(object);
    }   
}


