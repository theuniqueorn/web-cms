async function loadAllProjects(){
    const response = await fetch("./../backend/tab_defences.php",{
        method: "GET"
    });

    const data = await response.json();
    if(data.status === "OK"){
        console.log(data.projects);
        for (let project of data.projects) {
            addProjectToTable(project);
        }
    }else{
        console.log(data.message);
    }

}

function select(str) {
    return document.querySelector(str);
}
function validateData(obj, when){
    let errors = [];
    if (when == "add") {
        let today_date = new Date();
        let today = today_date.toISOString().substring(0, 10);
   
        if (obj.date < today) {
            errors.push("Грешка! Избрали сте дата, която вече е минала.");
        }
        let start = obj.begin;
        let end = obj.end;
    
        if (start > end) {
            errors.push("Грешка! Часа на започване не може да е след часа на завършване.");
        }
        if ((obj.duration === 0) || (obj.duration >= 60)) {
            errors.push("Грешка! Времето за защита трябва да е между 0 и 60 минути.");
        }
    }

    return errors;
}

 function editProject(obj){ 

    select("#updateID").value = obj.id; 
    select("#updateHour").value = obj.hour; 
    select("#updateDate").value = obj.date; 
    select("#updateStudentGroup").value = obj.studentGroup;
    select("#updateStudentName").value = obj.studentName;
    select("#updateStudentSurname").value = obj.studentSurname;
    select("#updateAbstractNumber").value = obj.abstractNumber;
    select("#updateAbstractTitle").value = obj.abstractTitle;

    var updateModal = document.getElementById("updateModal");
    var spanUpdate = document.getElementsByClassName("closeUpdate")[0];
    var updateInstructions = document.getElementById("updateInstructions");
    var info = document.getElementById("info");
    document.getElementById("updateID").setAttribute('disabled','');
    document.getElementById("updateHour").setAttribute('disabled','');
    document.getElementById("updateDate").setAttribute('disabled','');

    updateInstructions.innerText = "Въведете вашите данни, за да запазите слот за защита";
    updateModal.style.display = "block";
    spanUpdate.onclick = function() {
        updateModal.style.display = "none";
        document.getElementById("updateError").innerText = "";
    }
    info.onclick =  async function(event) {
        event.preventDefault();
        window.open(`abstracts.html?id=${obj.abstractNumber}`);
    }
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




function addProjectToTable(myObj){
    let tbl = document.getElementById("projectsTable");
    let row = document.createElement("tr");
    row.id = `r${myObj.id}`;
    let rowInner = "";
    if (myObj.studentGroup == null) {
        myObj.studentName = "";
        myObj.studentSurname = "";
        myObj.studentGroup = "";
        myObj.abstractNumber = "";
        myObj.abstractTitle = "";
    }
    rowInner = `
        <td class="pjHour">${myObj.hour}</td>
        <td class="pjDate">${myObj.date}</td>
        <td class="pjStudentGroup">${myObj.studentGroup}</td>
        <td class="pjStudentName">${myObj.studentName}</td>
        <td class="pjStudentSurname">${myObj.studentSurname}</td>
        <td class="pjAbstractNumber">${myObj.abstractNumber}</td>
        <td class="pjAbstractTitle">${myObj.abstractTitle}</td>`;

    row.innerHTML += rowInner;

    tbl.appendChild(row);

    row.onclick = (ev) => {
        editProject(myObj)
    };
    
}



window.onload = async function() {
    let content = document.getElementById("content");
    content.style.display = "none";
    const isAvailable = await fetch("./../backend/admin.php", {
        method: 'GET'
    });
    const available = await isAvailable.json();
    console.log(available);
    if(available.value == 1){
            //updateModal.style.display = "none";
            //window.open(`abstracts.html?id=${obj.abstractNumber}`);
            //return;
            content.style.display = "block";
    }else{
        const isAdmin = await fetch("./../backend/cookies.php", {
            method: 'GET'
        });
        const admin = await isAdmin.json();
        console.log(admin)
        let text = "Тази информация в момента е недостъпна. Въведи парола, за да достъпиш информацията!"
        if(admin.status == "error"){
            while(true){
                let inputPass = prompt(text);
                if(inputPass == null){
                    //updateModal.style.display = "none";
                    window.location.assign("denied.html");
                    //return;
                }
                const fieldData = {
                    password: inputPass
                }
                const addCookie = await fetch("./../backend/cookies.php", {
                    method: 'POST',
                    body: JSON.stringify(fieldData)
                });

                const added = await addCookie.json();
                if(added.status == "error"){
                    text = "Грешна парола, опитай отново!";
                    console.log(added.message);
                }
                if(added.status == "OK"){
                    //updateModal.style.display = "none";
                    //window.open(`abstracts.html?id=${obj.abstractNumber}`);
                    //return;
                    break;
                }
                
            }
        }//else{
         //   updateModal.style.display = "none";
         //   window.open(`abstracts.html?id=${obj.abstractNumber}`);
         //}
    }







    /////////////////////////////////////////////////////////////////



    content.style.display = "block";
    loadAllProjects();
    var addModal = document.getElementById("addModal");
    var addBtn = document.getElementById("addBtn");
    addBtn.onclick = function() {
        addModal.style.display = "block";
        for(const el of document.querySelectorAll('#addModal input, #addModal textarea')) el.value = '';
        document.getElementById("addError").innerText = '';
    }

    document.getElementsByClassName("closeAdd")[0].addEventListener("click", function(event) {
        addModal.style.display = "none";
    });

    
///////////////////////////////////////////////////////////////////////////////////////////////////
    document.getElementById("submit").addEventListener("click", async function(event) {
        event.preventDefault();
        if(!document.querySelector("#addForm").reportValidity()){
            return;
        }

        const fieldData = {
            date: document.getElementById("addDate").value,
            begin: document.getElementById("addHourBegin").value,
            end: document.getElementById("addHourEnd").value,
            duration: document.getElementById("addDuration").value,
        }

        var errors = validateData(fieldData, "add");
        if(errors.length == 0){
            const response = await fetch("./../backend/tab_defences.php",{
                    method: "POST",
                    body: JSON.stringify(fieldData)
            });
                
            const myObjects = await response.json();
            const message = myObjects.message;
            const status = myObjects.status;
            const objects = myObjects.projects
            objects.reverse();
           
            if(status === "OK"){
                objects.forEach(function(obj) {
                    addProjectToTable(obj);
                })
                addModal.style.display = "none";
            }else{
                var error = document.getElementById("addError");
                error.innerText = message;
            }
        }else{
            let errorMessage = "";
            for(let i = 0; i < errors.length; i ++){
                errorMessage += errors[i];
                errorMessage += "<br/>";
            }
            var errorDiv = document.getElementById("addError");
            errorDiv.innerHTML = errorMessage;
        }
    });
    document.getElementById("update").addEventListener("click", async function(event) {
        event.preventDefault();

        const fieldData = {
            id : document.getElementById("updateID").value, 
            hour: document.getElementById("updateHour").value,
            date: document.getElementById("updateDate").value,
            studentGroup: document.getElementById("updateStudentGroup").value,
            studentName: document.getElementById("updateStudentName").value,
            studentSurname: document.getElementById("updateStudentSurname").value,
            abstractNumber: document.getElementById("updateAbstractNumber").value,
            abstractTitle: document.getElementById("updateAbstractTitle").value
        }

        

        var errors = []; 
        if(errors.length == 0){
            const response = await fetch("./../backend/tab_defences.php",{
                method: "PUT",
                body: JSON.stringify(fieldData)
            });

            const myObj = await response.json();
            
            if(myObj.status === "OK"){
                console.log(myObj)
                

                document.querySelector(`#r${myObj.id} .pjHour`).innerText = myObj.hour;
                document.querySelector(`#r${myObj.id} .pjDate`).innerText = myObj.date;
                document.querySelector(`#r${myObj.id} .pjStudentGroup`).innerText = myObj.studentGroup;
                document.querySelector(`#r${myObj.id} .pjStudentName`).innerText = myObj.studentName;
                document.querySelector(`#r${myObj.id} .pjStudentSurname`).innerText = myObj.studentSurname;
                document.querySelector(`#r${myObj.id} .pjAbstractNumber`).innerText = myObj.abstractNumber;
                document.querySelector(`#r${myObj.id} .pjAbstractTitle`).innerText = myObj.abstractTitle;

                document.querySelector(`#r${myObj.id}`).onclick = () => {
                    editProject(myObj);
                };
                updateModal.style.display = "none";
            }else{
                var errorDiv = document.getElementById("updateError");
                errorDiv.innerHTML = myObj.message;
                console.log(myObj.message);
            }
        }else{
            
            let errorMessage = "";
            for(let i = 0; i < errors.length; i ++){
                errorMessage += errors[i];
                errorMessage += "<br/>";
            }
            var errorDiv = document.getElementById("updateError");
            errorDiv.innerHTML = errorMessage;
        }
    });

    document.getElementById("delete").addEventListener("click", async function(event) {

        event.preventDefault();
        console.log('handler called')
        let inputPass = prompt("Въведи парола, за да изтриеш!");
        const fieldData = {
            id: document.getElementById("updateID").value,
            password: inputPass
        }
        const response = await fetch("./../backend/tab_defences.php", {
            method: 'DELETE',
            body: JSON.stringify(fieldData)
        });

        const myObj = await response.json();
        console.log(myObj);
        if(myObj.status === "OK"){
            var prToDelete = document.querySelector(`#r${fieldData.id}`);
            prToDelete.remove();
            console.log("Entry deleted successfully!");
            updateModal.style.display = "none";
        }else{
            var errorDiv = document.getElementById("updateError");
            errorDiv.innerHTML = myObj.message;
        }
    });

    document.getElementById("reset").addEventListener("click", async function(event) {

        event.preventDefault();
        const fieldData = {
            id: document.getElementById("updateID").value,
            hour: document.getElementById("updateHour").value,
            date: document.getElementById("updateDate").value,
            studentGroup: null,
            studentName: null,
            studentSurname: null,
            abstractNumber: null,
            abstractTitle: null
        }
        const response = await fetch("./../backend/reset.php", {
            method: 'PUT',
            body: JSON.stringify(fieldData)
        });

        const myObj = await response.json();
        if(myObj.status === "OK"){
                
    
            document.querySelector(`#r${myObj.id} .pjHour`).innerText = myObj.hour;
            document.querySelector(`#r${myObj.id} .pjDate`).innerText = myObj.date;
            document.querySelector(`#r${myObj.id} .pjStudentGroup`).innerText = myObj.studentGroup;
            document.querySelector(`#r${myObj.id} .pjStudentName`).innerText = myObj.studentName;
            document.querySelector(`#r${myObj.id} .pjStudentSurname`).innerText = myObj.studentSurname;
            document.querySelector(`#r${myObj.id} .pjAbstractNumber`).innerText = myObj.abstractNumber;
            document.querySelector(`#r${myObj.id} .pjAbstractTitle`).innerText = myObj.abstractTitle;

            document.querySelector(`#r${myObj.id}`).onclick = () => {
                editProject(myObj);
            };
            updateModal.style.display = "none";
        }else{
            var errorDiv = document.getElementById("updateError");
            errorDiv.innerHTML = myObj.message;
            console.log(myObj.message);
        }
    });
}

