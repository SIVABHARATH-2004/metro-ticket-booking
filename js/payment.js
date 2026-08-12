// ======================================
// Metro Payment System
// payment.js FINAL
// Voice + QR + Payment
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
        speech.volume=1;


        speechSynthesis.speak(speech);

    }

}




// SHOW AMOUNT

window.onload=function(){


let fare =
localStorage.getItem("fare") || 50;


let amount =
document.querySelector(".amount");


if(amount){

amount.innerHTML=
"Amount : ₹"+fare;

}



voiceAssistant(
"Please select your payment method and scan QR code"
);


};







// CHANGE QR


function changeQR(app,element){



let qr =
document.getElementById("qrImage");



// Remove active

document.querySelectorAll(".option")
.forEach(function(item){

item.classList.remove("active");

});



// Add active

element.classList.add("active");





if(app=="gpay"){


qr.src="../image/gpayqr.jpeg";


localStorage.setItem(
"payment",
"Google Pay"
);


voiceAssistant(
"Google Pay selected. Please scan QR code"
);


}





else if(app=="phonepe"){


qr.src="../image/phonepayqr.jpeg";


localStorage.setItem(
"payment",
"PhonePe"
);


voiceAssistant(
"PhonePe selected. Please scan QR code"
);


}





else if(app=="paytm"){


qr.src="../image/paytmqr.jpeg";


localStorage.setItem(
"payment",
"Paytm"
);


voiceAssistant(
"Paytm selected. Please scan QR code"
);


}



}








// PAY NOW


function payNow(){



let selected =
document.querySelector(".option.active");



if(!selected){


alert(
"Select Payment Method"
);


voiceAssistant(
"Please select payment method"
);


return;

}





voiceAssistant(
"Payment successful. Generating your metro ticket"
);



localStorage.setItem(
"paymentStatus",
"Success"
);





setTimeout(function(){


window.location.href="ticket.html";


},2000);



}