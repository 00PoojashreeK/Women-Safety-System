let latitude = "";
let longitude = "";

const siren =
document.getElementById("sirenSound");

function updateClock(){

    let now = new Date();

    document.getElementById("clock")
    .innerHTML = now.toLocaleTimeString();
}

setInterval(updateClock,1000);

function getLocation(){

    if(navigator.geolocation){

        navigator.geolocation.watchPosition(
            showPosition,
            showError
        );

    }else{

        document.getElementById("locationText")
        .innerHTML =
        "Location not supported";
    }
}

function showPosition(position){

    latitude = position.coords.latitude;
    longitude = position.coords.longitude;

    document.getElementById("locationText")
    .innerHTML =
    `Latitude : ${latitude}
    <br>
    Longitude : ${longitude}`;

    document.getElementById("mapFrame").src =
    `https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`;
}

function showError(){

    document.getElementById("locationText")
    .innerHTML =
    "Unable to fetch location";
}

getLocation();

const sosBtn =
document.getElementById("sosBtn");

sosBtn.addEventListener("click", async()=>{

    document.getElementById("statusText")
    .innerHTML =
    "STATUS : EMERGENCY ACTIVATED";

    try{

        const response = await fetch(

            "http://localhost:5000/send-sos",

            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({

                    latitude,
                    longitude
                })
            }
        );

        const data = await response.json();

        showCustomAlert(

            "SOS ACTIVATED",

            data.message
        );

    }catch(error){

        showCustomAlert(

            "Error",

            "Backend Connection Failed"
        );
    }
});

function saveContact(){

    let name =
    document.getElementById("contactName").value;

    let number =
    document.getElementById("contactNumber").value;

    if(name==="" || number===""){

        showCustomAlert(
            "Error",
            "Please fill all fields"
        );

        return;
    }

    let contacts =
    JSON.parse(localStorage.getItem("contacts"))
    || [];

    contacts.push({
        name,
        number
    });

    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );

    loadContacts();

    document.getElementById("contactName").value="";
    document.getElementById("contactNumber").value="";

    showCustomAlert(
        "Success",
        "Emergency Contact Saved Successfully"
    );
}

function loadContacts(){

    let contacts =
    JSON.parse(localStorage.getItem("contacts"))
    || [];

    let contactList =
    document.getElementById("contactList");

    contactList.innerHTML = "";

    contacts.forEach(contact=>{

        let li =
        document.createElement("li");

        li.innerHTML =
        `<strong>${contact.name}</strong>
        <br>
        ${contact.number}`;

        contactList.appendChild(li);
    });
}

loadContacts();

function fakeCall(){

    showCustomAlert(
        "Incoming Call",
        "Mom is Calling..."
    );
}

function findPolice(){

    window.open(
`https://www.google.com/maps/search/police+station/@${latitude},${longitude},15z`
    );
}

function showTips(){

    document.getElementById("tipsSection")
    .scrollIntoView({
        behavior:"smooth"
    });
}

function showCustomAlert(title,message){

    document.getElementById("customAlert")
    .style.display = "flex";

    document.getElementById("alertTitle")
    .innerHTML = title;

    document.getElementById("alertMessage")
    .innerHTML = message;
}

function closeAlert(){

    document.getElementById("customAlert")
    .style.display = "none";
}