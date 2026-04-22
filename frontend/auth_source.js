window.onload = async function() {
        const isAdmin = await fetch("./../backend/cookies.php", {
            method: 'GET'
        });
        const admin = await isAdmin.json();
        console.log(admin);
        if(admin.status == "error"){
            while(true){
                let inputPass = prompt("Въведи парола за достъп!");
                if(inputPass == null){
                    window.location="denied.html";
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
                    window.location="admin.html";
                    break;
                }
                
            }
        }else{
            if(admin.status == "OK"){
                window.location="admin.html";
            }
        }
    


}