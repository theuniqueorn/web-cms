
function editProject(obj){

    var updateModal = document.getElementById("updateModal");
    var spanUpdate = document.getElementsByClassName("closeUpdate")[0];
    var updateInstructions = document.getElementById("updateInstructions");
    var acceptBtn= document.getElementById("accept");
    var declineBtn= document.getElementById("decline");

    updateInstructions.innerText = "Одобрявате ли тази тема за реферат: " + obj.projectNumber + ". " + obj.projectName + "?";
    updateModal.style.display = "block";
    spanUpdate.onclick = function() {
        updateModal.style.display = "none";
    }
    declineBtn.onclick = async function() {
        //updateModal.style.display = "none";
        const response = await fetch("./../backend/admin_abstracts.php", {
            method: 'DELETE',
            body: JSON.stringify(obj)
        });

        const myObj = await response.json();
        console.log(myObj);
        if(myObj.status === "OK"){
            console.log("deleted");
            var prToDelete = document.querySelector(`#r${obj.projectNumber}`);
            prToDelete.remove();
            console.log("Entry deleted successfully!");
            updateModal.style.display = "none";
        }else{
            var errorDiv = document.getElementById("updateError");
            errorDiv.innerHTML = myObj.message;
            console.log(myObj.message);
        }
    }
    acceptBtn.onclick = async function() {
        const response = await fetch("./../backend/admin_abstracts.php", {
            method: 'PUT',
            body: JSON.stringify(obj)
        });

        const myObj = await response.json();
        console.log(myObj);
        if(myObj.status === "OK"){
            var prToDelete = document.querySelector(`#r${obj.projectNumber}`);
            prToDelete.remove();
            console.log("Entry updated successfully!");
            updateModal.style.display = "none";
        }else{
            var errorDiv = document.getElementById("updateError");
            errorDiv.innerHTML = myObj.message;
            console.log(myObj.message);
        }
    }
}

function e(s){
    return s.replaceAll("<", "&lt").replaceAll(">", "&gt");
}

function addProjectToTable(myObj){
    console.log("adding", myObj);
    let tbl = document.getElementById("projectsTable");
    let row = document.createElement("tr");
    row.id = `r${myObj.projectNumber}`;

    
    let rowInner = "";
    rowInner = `
        <td class="pjStatus">${e(myObj.status)}</td>
        <td class="pjNumber">${e(myObj.projectNumber)}</td>
        <td class="pjName">${e(myObj.projectName)}</td>`;
    
    
    rowInner += `<td class="pjExResources" >`; 
    //myObj.exampleResources = myObj.exampleResources.trim();
    let exampleList = myObj.exampleResources.split(",");
    if(exampleList.length > 0 && exampleList[0] != ''){
        for(let i = 0; i < exampleList.length; i ++){
            exampleList[i] = exampleList[i].trim();
            rowInner += `&#x2022;&nbsp;<a href="${e(exampleList[i])}" target="_blank">${e(exampleList[i])}</a><br/>`; 
        }
    }
    rowInner += `</td>`;
    row.innerHTML = rowInner;

    
    
    rowInner += `<td class="pjStResources" >`; 
    let studentList = myObj.studentResources.split(",");
    if(studentList.length > 0 && studentList[0] != ''){
        for(let i = 0; i < studentList.length; i ++){
            studentList[i] = studentList[i].trim();
            rowInner += `&#x2022;&nbsp;<a href="${e(studentList[i])}" target="_blank">${e(studentList[i])}</a><br/>`; 
        }
    }
    rowInner += `</td>`;
    row.innerHTML = rowInner;

    row.innerHTML += `
        <td class="pjconPresentation">${e(myObj.contentPresentation)}</td>
        <td class="pjconExamples">${e(myObj.contentExamples)}</td>
        <td class="pjsumPresentation">${e(myObj.summaryPresentation)}</td>
        <td class="pjKeywords">${e(myObj.keywords)}</td>
        <td class="pjComments">${e(myObj.comments)}</td>
    `;
    
    tbl.appendChild(row);

    row.onclick = (ev) => {
        if(ev.target.tagName === 'A') return;
        editProject(myObj)
    };
    
}



async function loadValues(){
    const response = await fetch("./../backend/admin.php",{
        method: "GET"
    });
    
    const data = await response.json();
    if(data.status === "OK"){
        if(data.value == 1){
            document.getElementById("links").checked = true;
        }
        console.log(data);
    }
}

async function getProjectsToConfirm(){
    console.log("asdf");
    const response = await fetch("./../backend/admin_abstracts.php",{
        method: "GET"
    });
    
    const data = await response.json();
    console.log(data);
    if(data.reqStatus === "OK"){
        //console.log(data);
        for (let project of data.projects) {
            console.log("**")
            addProjectToTable(project);
        }
    }
}

window.onload = async function() {
    const isAdmin = await fetch("./../backend/cookies.php", {
        method: 'GET'
    });
    const admin = await isAdmin.json();
    console.log(admin);
    if(admin.status == "error"){
        window.location="denied.html";
        return;
    }
    loadValues();
    getProjectsToConfirm();
    var saveButton = document.getElementById("saveChanges");
    var acceptAllBtn = document.getElementById("acceptAll");
    saveButton.addEventListener("click", async function(event) {
        event.preventDefault();
        let val = document.getElementById("links").checked;
        (val ? val=1 : val=0);
        let fieldData = {
            value: val
        }

        const response = await fetch("./../backend/admin.php",{
            method: "PUT",
            body: JSON.stringify(fieldData)
        });

        const myObj = await response.json();
        console.log(myObj);
        
    });

    acceptAllBtn.addEventListener("click", async function(event) {
        event.preventDefault();
        const getResponse = await fetch("./../backend/admin_abstracts.php",{
            method: "GET"
        });
        
        const data = await getResponse.json();
        //console.log(data);
        if(data.reqStatus === "OK"){
            //console.log(data);
            for (let project of data.projects) {
                const response = await fetch("./../backend/admin_abstracts.php", {
                    method: 'PUT',
                    body: JSON.stringify(project)
                });
        
                const myObj = await response.json();
                console.log(myObj);
                if(myObj.status === "OK"){
                    var prToDelete = document.querySelector(`#r${project.projectNumber}`);
                    prToDelete.remove();
                    console.log("Entry updated successfully!");
                    updateModal.style.display = "none";
                }else{
                    var errorDiv = document.getElementById("updateError");
                    errorDiv.innerHTML = myObj.message;
                    console.log(myObj.message);
                }
            }
        }



        

    });


}