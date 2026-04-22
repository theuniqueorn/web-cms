async function loadAllProjects(){
    const response = await fetch("./../backend/tab_abstracts.php",{
        method: "GET"
    });

    const data = await response.json();
   if(data.status === "OK"){
        let prToHighlight = new URL(location.href).searchParams.get('id');
        
        console.log(data.projects);
        for (let project of data.projects) {
            addProjectToTable(project, prToHighlight);
        }
        if(prToHighlight != null){
            //$.scrollTo(`r${prToHighlight}`, 800, {easing:'elasout'});
            document.getElementById(`r${prToHighlight}`).scrollIntoView();
            var element = document.getElementById(`r${prToHighlight}`);
            var origcolor = element.style.backgroundColor
            element.style.backgroundColor = "#fffb00";
            var t = setTimeout(function(){
            element.style.backgroundColor = origcolor;
            },(1*1000));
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
    const isValidUrl = urlString=> {
        var urlPattern = new RegExp('^(https?:\\/\\/)?'+ // validate protocol
        '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|'+ // validate domain name
        '((\\d{1,3}\\.){3}\\d{1,3}))'+ // validate OR ip (v4) address
        '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*'+ // validate port and path
        '(\\?[;&a-z\\d%_.~+=-]*)?'+ // validate query string
        '(\\#[-a-z\\d_]*)?$','i'); // validate fragment locator
        return urlPattern.test(urlString);
    }
    if (when == "add"){
        if(isNaN(obj.projectNumber)){
            errors.push("Грешка: Номерът на проект трябва да бъде число!");
        }
        if(obj.projectName.length < 5){
            errors.push("Грешка: Името на проекта е твърде кратко, трябва да бъде поне 5 символа!");
        }
        if(obj.projectName.length > 200){
            errors.push("Грешка: Името на проекта е твърде дълго, трябва да бъде максимум 200 символа!");
        }                    
        if(!(/[a-zA-Zа-яА-Я0-9]/i.test(obj.projectName))){
            errors.push("Грешка: Името на проекта трябва да съдържа букви!");
        }
        //TODO: make them look like list of links
        var exampleLinks = obj.exampleResources.split(',');
        
        
        if(obj.exampleResources.length > 0){
            if(exampleLinks.length <= 1500){
                for (let i = 0; i < exampleLinks.length; i ++){    
                    exampleLinks[i] = exampleLinks[i].trim();
                    if(!isValidUrl(exampleLinks[i])){
                        errors.push("Грешка: Невалиден линк в примерните ресурси! Моля, проверете линк номер: " + (i+1));
                    }
                }
                
            }else{
                errors.push("Грешка: Полето с примерни ресурси трябва да съдържа максимум 1500 символа!");
            }
        }
        
    }

    var studentLinks = obj.studentResources.split(',');
    if(obj.studentResources.length > 0){
        if(studentLinks.length <= 1500){          
            for (let i = 0; i < studentLinks.length; i ++){ 
                studentLinks[i] = studentLinks[i].trim()   
                if(!isValidUrl(studentLinks[i])){
                    errors.push("Грешка: Невалиден линк в полето с използвани ресурси! Моля, проверете линк номер: " + (i+1));
                }
            }
        }else{
            errors.push("Грешка: Полето с използвани ресурси трябва да съдържа максимум 1500 символа!");
        }
    }
    if(obj.contentPresentation.length > 0){
        if(obj.contentPresentation.length < 10){
            errors.push("Грешка: Полето съдържание на презентацията трябва да съдържа минимум 10 символа!");
        }
        if(obj.contentPresentation.length > 300){
            errors.push("Грешка: Полето съдържание на презентацията трябва да съдържа максимум 300 символа!");
        }                    
        if(!(/[a-zA-Zа-яА-Я]/i.test(obj.contentPresentation))){
            errors.push("Грешка: Полето съдържание на презентацията трябва да съдържа букви!");
        }
    }

    if(obj.contentExamples.length > 0){
        if(obj.contentExamples.length < 10){
            errors.push("Грешка: Полето съдържание на примерите трябва да съдържа минимум 10 символа!");
        }
        if(obj.contentExamples.length > 300){
            errors.push("Грешка: Полето съдържание на примерите трябва да съдържа максимум 300 символа!");
        }                    
        if(!(/[a-zA-Zа-яА-Я]/i.test(obj.contentExamples))){
            errors.push("Грешка: Полето съдържание на примерите трябва да съдържа букви!");
        }
    }
    if(obj.summaryPresentation.length > 0){
        if(obj.summaryPresentation.length < 10){
            errors.push("Грешка: Полето резюме на презентацията трябва да съдържа минимум 10 символа!");
        }
        if(obj.summaryPresentation.length > 400){
            errors.push("Грешка: Полето резюме на презентацията трябва да съдържа максимум 400 символа!");
        }                    
        if(!(/[a-zA-Zа-яА-Я]/i.test(obj.summaryPresentation))){
            errors.push("Грешка: Полето резюме на презентацията трябва да съдържа букви!");
        }
    }

    if(obj.keywords.length > 0){
        if(obj.keywords.length > 300){
            errors.push("Грешка: Полето за ключови думи трябва да съдържа максимум 300 символа!");
        }
        if(!(/[a-zA-Zа-яА-Я]/i.test(obj.keywords))){
            errors.push("Грешка: Полето ключови думи трябва да съдържа букви!");
        }
    }

    if(obj.comments.length > 0){
        if(obj.comments.length > 200){
            errors.push("Грешка: Полето за коментари трябва да съдържа максимум 200 символа!");
        }
        if(!(/[a-zA-Zа-яА-Я]/i.test(obj.comments))){
            errors.push("Грешка: Полето коментари трябва да съдържа букви!");
        }
    }

    return errors;
}

 function editProject(obj){
    select("#updateProjectNumber").value = obj.projectNumber;
    select("#updateProjectName").value = obj.projectName;
    select("#updateExamlpeResources").value = obj.exampleResources;
    select("#updateStudentResources").value = obj.studentResources;
    select("#updateContentPresentation").value = obj.contentPresentation;
    select("#updateContentExamples").value = obj.contentExamples;
    select("#updateSummaryPresentation").value = obj.summaryPresentation;
    select("#updateKeywords").value = obj.keywords;
    select("#updateComments").value = obj.comments;

    var updateModal = document.getElementById("updateModal");
    var spanUpdate = document.getElementsByClassName("closeUpdate")[0];
    var updateInstructions = document.getElementById("updateInstructions");
    document.getElementById("updateProjectNumber").setAttribute('disabled','');
    document.getElementById("updateProjectName").setAttribute('disabled','');
    document.getElementById("updateExamlpeResources").setAttribute('disabled','');

    updateInstructions.innerText = "Моля попълнете следните полета, за да промените данните за тема номер " + obj.projectNumber + ": " + obj.projectName + "!";
    updateModal.style.display = "block";
    spanUpdate.onclick = function() {
        updateModal.style.display = "none";
        document.getElementById("updateError").innerText = "";
    }
}

function e(s){
    return s.replaceAll("<", "&lt").replaceAll(">", "&gt");
}

function addProjectToTable(myObj, prToHighlight){
    let tbl = document.getElementById("projectsTable");
    //TODO: database id - fix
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

    if(prToHighlight != null && prToHighlight == myObj.projectNumber){
        //row.style.backgroundColor="orange";
    }
    
    tbl.appendChild(row);

    row.onclick = (ev) => {
        if(ev.target.tagName === 'A') return;
        editProject(myObj)
    };
    
}



window.onload = function() {
    loadAllProjects();
///////////////////////////////////////////////////////////////////////////////////////////////////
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
            status: "Pending",
            projectNumber: document.getElementById("addProjectNumber").value,
            projectName: document.getElementById("addProjectName").value,
            exampleResources: document.getElementById("addExamlpeResources").value,
            studentResources: document.getElementById("addStudentResources").value,
            contentPresentation: document.getElementById("addContentPresentation").value,
            contentExamples: document.getElementById("addContentExamples").value,
            summaryPresentation: document.getElementById("addSummaryPresentation").value,
            keywords: document.getElementById("addKeywords").value,
            comments: document.getElementById("addComments").value
        }

        var errors = validateData(fieldData,"add");
        console.log(errors);
        if(errors.length == 0){
            //add to database
            const response = await fetch("./../backend/tab_abstracts.php",{
                    method: "POST",
                    body: JSON.stringify(fieldData)
            });
                

            const myObj = await response.json();
            console.log(myObj);

            if(myObj.status === "OK"){
                addProjectToTable(fieldData);
                addModal.style.display = "none";
            }else{
                var error = document.getElementById("addError");
                error.innerText = myObj.message;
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
            projectNumber: document.getElementById("updateProjectNumber").value,
            projectName: document.getElementById("updateProjectName").value,
            exampleResources: document.getElementById("updateExamlpeResources").value,
            studentResources: document.getElementById("updateStudentResources").value,
            contentPresentation: document.getElementById("updateContentPresentation").value,
            contentExamples: document.getElementById("updateContentExamples").value,
            summaryPresentation: document.getElementById("updateSummaryPresentation").value,
            keywords: document.getElementById("updateKeywords").value,
            comments: document.getElementById("updateComments").value
        }

        

        var errors = validateData(fieldData,"update");
        if(errors.length == 0){
            const response = await fetch("./../backend/tab_abstracts.php",{
                method: "PUT",
                body: JSON.stringify(fieldData)
            });

            const myObj = await response.json();
            
            if(myObj.status === "OK"){
                let rowInner = "";
                rowInner += `<td class="pjExResources" >`; 
                let exampleList = fieldData.exampleResources.split(",");
                if(exampleList.length > 0 && exampleList[0] != ''){
                    for(let i = 0; i < exampleList.length; i ++){
                        rowInner += `&#x2022;&nbsp;<a href="${exampleList[i]}" target="_blank">${exampleList[i]}</a><br/>`; 
                    }
                }
                rowInner += `</td>`;
                document.querySelector(`#r${fieldData.projectNumber} .pjExResources`).innerHTML = rowInner;

                rowInner = "";
                rowInner += `<td class="pjStResources" >`; 
                let studentList = fieldData.studentResources.split(",");
                if(studentList.length > 0 && studentList[0] != ''){
                    for(let i = 0; i < studentList.length; i ++){
                        rowInner += `&#x2022;&nbsp;<a href="${studentList[i]}" target="_blank">${studentList[i]}</a><br/>`; 
                    }
                }
                rowInner += `</td>`;
                
                document.querySelector(`#r${fieldData.projectNumber} .pjStResources`).innerHTML = rowInner;
                document.querySelector(`#r${fieldData.projectNumber} .pjconPresentation`).innerText = fieldData.contentPresentation;
                document.querySelector(`#r${fieldData.projectNumber} .pjconExamples`).innerText = fieldData.contentExamples;
                document.querySelector(`#r${fieldData.projectNumber} .pjsumPresentation`).innerText = fieldData.summaryPresentation;
                document.querySelector(`#r${fieldData.projectNumber} .pjKeywords`).innerText = fieldData.keywords;
                document.querySelector(`#r${fieldData.projectNumber} .pjComments`).innerText = fieldData.comments;

                document.querySelector(`#r${fieldData.projectNumber}`).onclick = (ev) => {
                    if(ev.target.tagName === 'A') return;
                    editProject(fieldData)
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

    ///ADMIN OPERATION
    document.getElementById("delete").addEventListener("click", async function(event) {
        event.preventDefault();

        const isAdmin = await fetch("./../backend/cookies.php", {
            method: 'GET'
        });
        const admin = await isAdmin.json();
        if(admin.status == "error"){
            while(true){
                let inputPass = prompt("Въведи парола, за да изтриеш!");
                if(inputPass == null){
                    updateModal.style.display = "none";
                    return;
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
                    console.log(added.message);
                    
                }
                if(added.status == "OK"){
                    break;
                }
                
            }
        }
        

        const fieldData = {
            projectNumber: document.getElementById("updateProjectNumber").value,
        }
        const response = await fetch("./../backend/tab_abstracts.php", {
            method: 'DELETE',
            body: JSON.stringify(fieldData)
        });

        const myObj = await response.json();
        console.log(myObj);
        if(myObj.status === "OK"){
            console.log("deleted");
            var prToDelete = document.querySelector(`#r${fieldData.projectNumber}`);
            prToDelete.remove();
            console.log("Entry deleted successfully!");
            updateModal.style.display = "none";
        }else{
            var errorDiv = document.getElementById("updateError");
            errorDiv.innerHTML = myObj.message;
            console.log(myObj.message);
        }
        
    });

    const fileEl = document.querySelector('#csv-file-input');
    fileEl.addEventListener('input', function(ev) {
        var reader = new FileReader();
        reader.readAsText(fileEl.files[0], "UTF-8");
        reader.onload = async function() {
            const text = reader.result.replaceAll("\r\n", '\n'); // Alias
            const rows = []; 
            let row = [];
            let cellBegin = 0;
            let currentlyInString = false;
            for(let i = 0;i < text.length;i ++) {
                if(text[i] == '"') {
                    currentlyInString = !currentlyInString;
                    continue;
                }
                if(text[i] == ',' && !currentlyInString) {
                    row.push(text.slice(cellBegin, i));
                    cellBegin = i+1;
                    continue;
                }
                if(text[i] == '\n' && !currentlyInString) {
                    row.push(text.slice(cellBegin, i));
                    rows.push(row);
                    row = [];
                    cellBegin = i+1;
                }
            }
        
            //console.log('end of loop')
            //console.log(rows);
            for(let i = 1; i < rows.length; i ++){
                const fieldData = {
                    status: "Pending",
                    projectNumber: rows[i][3],
                    projectName: rows[i][4],
                    exampleResources: rows[i][5],
                    studentResources: rows[i][6],
                    contentPresentation: rows[i][7],
                    contentExamples: rows[i][8],
                    summaryPresentation: rows[i][9],
                    keywords: rows[i][10],
                    comments: rows[i][11]
                }
                let result = normalize(fieldData);
                console.log(result);
                let errors = validateData(result,"add");
                //console.log(result);
                
                if(errors.length > 0){
                    console.log("Could not add project number " + fieldData.projectNumber +" due to error " + errors);
                    continue;
                }
                const response = await fetch("./../backend/tab_abstracts.php",{
                    method: "POST",
                    body: JSON.stringify(result)
                });
                    

                const myObj = await response.json();

                if(myObj.status === "OK"){
                    addProjectToTable(result);
                }/*else{
                    var error = document.getElementById("addError");
                    error.innerText = myObj.message;
                }*/
                    
            }
        }
        
    });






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


function normalize(obj){
    const result = {
        status: obj.status,
        projectNumber: obj.projectNumber,
        projectName: obj.projectName,
        exampleResources: obj.exampleResources,
        studentResources: obj.studentResources,
        contentPresentation: obj.contentPresentation,
        contentExamples: obj.contentExamples,
        summaryPresentation: obj.summaryPresentation,
        keywords: obj.keywords,
        comments: obj.comments
    }

    result.projectName = result.projectName.replaceAll("\"","");
    result.contentPresentation = result.contentPresentation.replaceAll("\"","");
    result.contentExamples = result.contentExamples.replaceAll("\"","");
    result.summaryPresentation = result.summaryPresentation.replaceAll("\"","");
    result.keywords = result.keywords.replaceAll("\"","");
    result.comments = result.comments.replaceAll("\"","");

    const regex = /\[.*\]|\"/gm;
    //const splitRegex = /[(\s|,)*]/gm;
    
    result.exampleResources = result.exampleResources.replaceAll(regex,'');
    //console.log(result.exampleResources);
    result.exampleResources = result.exampleResources.split(/[,\s]/);
    result.exampleResources = result.exampleResources.filter(el => el.length > 0);
    result.exampleResources = result.exampleResources.join(",");
    //result.studentResources = result.studentResources.replaceAll("\"",'');
    result.studentResources = result.studentResources.replaceAll(regex,'');
    
    result.studentResources = result.studentResources.split(/[,\s]/);
    result.studentResources = result.studentResources.filter(el => el.length > 0);
    result.studentResources =  result.studentResources.join(",");
    return result;
}