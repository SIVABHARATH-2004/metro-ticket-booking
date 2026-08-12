// ======================================
// Metro Ticket Booking Machine
// ticket.js FINAL
// ======================================



// VOICE ASSISTANT

function voiceAssistant(message){

    if(window.speechSynthesis){

        speechSynthesis.cancel();

        let speech =
        new SpeechSynthesisUtterance(message);


        speech.lang="en-IN";
        speech.rate=1;
        speech.pitch=1;


        speechSynthesis.speak(speech);

    }

}






// LOAD TICKET


window.onload=function(){



// Passenger Details

let name =
localStorage.getItem("name") || "-";


let age =
localStorage.getItem("age") || "-";


let mobile =
localStorage.getItem("mobile") || "-";



// Journey Details

let source =
localStorage.getItem("source") || "-";


let destination =
localStorage.getItem("destination") || "-";



// Fare

let fare =
localStorage.getItem("fare") || "0";



// Payment

let payment =
localStorage.getItem("payment") || "UPI";




// Ticket ID

let ticketID =
"HMR" +
Math.floor(
Math.random()*900000+100000
);






// Insert Details


document.getElementById("ticketDetails")
.innerHTML=`

<p><b>Ticket ID :</b> ${ticketID}</p>

<p><b>Passenger Name :</b> ${name}</p>

<p><b>Age :</b> ${age}</p>

<p><b>Mobile :</b> ${mobile}</p>

<p><b>From :</b> ${source}</p>

<p><b>To :</b> ${destination}</p>

<p><b>Fare :</b> ₹${fare}</p>

<p><b>Payment :</b> ${payment}</p>

<p><b>Date :</b> ${new Date().toLocaleDateString()}</p>

<p><b>Time :</b> ${new Date().toLocaleTimeString()}</p>

`;








// QR GENERATION


let qrBox =
document.getElementById("qrcode");



if(qrBox){


qrBox.innerHTML="";



new QRCode(qrBox,{

text:

`Hyderabad Metro Ticket

Passenger : ${name}

From : ${source}

To : ${destination}

Fare : ₹${fare}

Payment : ${payment}

Ticket ID : ${ticketID}`,

width:180,

height:180


});


}







// SAVE HISTORY


let history =
JSON.parse(
localStorage.getItem("history")
) || [];



history.push({

id:ticketID,

name:name,

fare:fare

});



localStorage.setItem(
"history",
JSON.stringify(history)
);







// VOICE


setTimeout(()=>{


voiceAssistant(
"Your payment is successful. Your Hyderabad metro ticket has been generated"
);


},1000);

window.onload=function(){

let msg=new SpeechSynthesisUtterance(
"Your Hyderabad Metro ticket has been generated successfully. Thank you for travelling with Metro."
);

msg.rate=1;
msg.pitch=1;

speechSynthesis.speak(msg);

}



};