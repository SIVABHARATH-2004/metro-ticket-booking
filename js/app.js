// ======================================
// Metro Ticket Booking Machine
// app.js with Voice Assistant
// ======================================



// CLOCK

function updateClock(){

    let now = new Date();

    let clock = document.getElementById("clock");
    let date = document.getElementById("todayDate");


    if(clock){
        clock.innerHTML = now.toLocaleTimeString();
    }


    if(date){
        date.innerHTML = now.toDateString();
    }

}

setInterval(updateClock,1000);

updateClock();




// ===============================
// VOICE ASSISTANT
// ===============================


function voiceAssistant(message){

    if(window.speechSynthesis){

        speechSynthesis.cancel();

        let speech = new SpeechSynthesisUtterance(message);

        speech.lang = "en-IN";
        speech.rate = 1;
        speech.pitch = 1;
        speech.volume = 1;


        speechSynthesis.speak(speech);

    }

}




// ===============================
// HIDE SCREENS
// ===============================


function hideScreens(){


let screens=[

"welcomeScreen",
"journeyScreen",
"passengerScreen",
"fareScreen",
"paymentScreen",
"ticketScreen"

];


screens.forEach(function(id){


let page=document.getElementById(id);


if(page){

page.classList.add("d-none");

}


});


}





// ===============================
// PROGRESS BAR
// ===============================


function progress(value){


let bar=document.getElementById("progressBar");


if(bar){

bar.style.width=value+"%";

}


}





// ===============================
// START BOOKING
// ===============================


function showJourney(){


hideScreens();


document.getElementById("journeyScreen")
.classList.remove("d-none");


progress(20);



voiceAssistant(
"Please select your source and destination station"
);



}







// ===============================
// STATION NEXT BUTTON
// ===============================


function nextPassenger(){



let source =
document.getElementById("source").value;



let destination =
document.getElementById("destination").value;




if(source=="Select Source"){

alert("Please select source station");

voiceAssistant(
"Please select source station"
);

return;

}



if(destination=="Select Destination"){

alert("Please select destination station");

voiceAssistant(
"Please select destination station"
);

return;

}




if(source==destination){

alert(
"Source and destination cannot be same"
);


voiceAssistant(
"Source and destination cannot be same"
);


return;

}




localStorage.setItem(
"source",
source
);


localStorage.setItem(
"destination",
destination
);



hideScreens();



document.getElementById("passengerScreen")
.classList.remove("d-none");



progress(40);



voiceAssistant(
"Please enter passenger details"
);



}







// ===============================
// CALCULATE FARE
// ===============================


function getTicketPrice(){



let name =
document.getElementById("name").value;



let age =
document.getElementById("age").value;



let mobile =
document.getElementById("mobile").value;



let tickets =
Number(document.getElementById("tickets").value);





if(name==""){

alert("Enter Passenger Name");

voiceAssistant(
"Please enter passenger name"
);

return;

}



if(age==""){

alert("Enter Age");

voiceAssistant(
"Please enter age"
);

return;

}




if(mobile.length!=10){

alert("Enter valid mobile number");

voiceAssistant(
"Please enter valid mobile number"
);

return;

}





let fare=tickets*50;



localStorage.setItem(
"name",
name
);


localStorage.setItem(
"age",
age
);


localStorage.setItem(
"mobile",
mobile
);


localStorage.setItem(
"tickets",
tickets
);



localStorage.setItem(
"fare",
fare
);




document.getElementById("fare")
.innerHTML=fare;



hideScreens();



document.getElementById("fareScreen")
.classList.remove("d-none");



progress(60);



voiceAssistant(
"Your ticket fare is rupees "+fare+
". Please proceed to payment"
);



}





// ===============================
// PAYMENT
// ===============================


function goPayment(){


voiceAssistant(
"Opening payment page. Please complete your payment"
);


setTimeout(()=>{

window.location.href="payment.html";


},1500);



}





// ===============================
// DARK MODE
// ===============================


function toggleTheme(){

document.body.classList.toggle("dark");


voiceAssistant(
"Theme changed"
);


}






// ===============================
// FIRST PAGE VOICE
// ===============================


window.onload=function(){


setTimeout(()=>{


voiceAssistant(
"Welcome to Hyderabad Metro Ticket Booking Machine"
);


},1000);



};