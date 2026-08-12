// ======================================
// Metro Ticket Booking Machine
// station.js FINAL
// ======================================



// METRO STATIONS

const stations = [

"Miyapur",

"Kukatpally",

"Ameerpet",

"Punjagutta",

"Khairatabad",

"Lakdikapul",

"MG Bus Station",

"Secunderabad",

"Paradise",

"Nampally",

"Nagole",

"LB Nagar",

"HITEC City",

"Raidurg",

"IKEA Hyderabad",

"Inorbit Mall",

"NTR Gardens",

"Ramoji Film City"

];





// LOAD STATIONS


window.addEventListener(
"DOMContentLoaded",
()=>{


let source =
document.getElementById("source");


let destination =
document.getElementById("destination");



if(source && destination){



stations.forEach(
station=>{


let option1 =
document.createElement("option");


option1.value=station;

option1.textContent=station;


source.appendChild(option1);




let option2 =
document.createElement("option");


option2.value=station;

option2.textContent=station;


destination.appendChild(option2);



});



}



});







// DISTANCE MAP


const distanceMap={


"Miyapur":0,

"Kukatpally":5,

"Ameerpet":12,

"Punjagutta":15,

"Khairatabad":18,

"Lakdikapul":20,

"MG Bus Station":25,

"Secunderabad":32,

"Paradise":30,

"Nampally":22,

"Nagole":40,

"LB Nagar":45,

"HITEC City":35,

"Raidurg":38,

"IKEA Hyderabad":39,

"Inorbit Mall":40,

"NTR Gardens":24,

"Ramoji Film City":60


};






// GET DISTANCE


function getDistance(){


let source =
document.getElementById("source").value;


let destination =
document.getElementById("destination").value;



let from =
distanceMap[source];


let to =
distanceMap[destination];



if(from===undefined || to===undefined){

return 0;

}



return Math.abs(to-from);


}







// VOICE


function stationVoice(message){


if(window.speechSynthesis){


let speech =
new SpeechSynthesisUtterance(message);


speech.lang="en-IN";

speech.rate=1;


speechSynthesis.speak(speech);



}


}






// OPTIONAL DISTANCE SHOW


function showDistance(){


let km=getDistance();



stationVoice(
"Your journey distance is "+km+" kilometers"
);



console.log(
"Distance:",
km,
"KM"
);


}