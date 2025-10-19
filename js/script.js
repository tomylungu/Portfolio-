function sendMail() {
    let parms = {
        name : document.getElementById("name").value,
        email : document.getElementById("email").value,
        subject : document.getElementById("subject").value,
        message : document.getElementById("message").value
    };

    emailjs.send("service_t5s3xdn","template_hha2rus",parms).then(alert("Your message has been sent successfully!"))
    .then(function(res){
        console.log("success", res.status);
    }) 
}