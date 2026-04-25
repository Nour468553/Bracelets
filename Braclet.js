const Bracletbtn=document.getElementById("Bracletbtn")


Bracletbtn.onclick=function(){
    this.innerHTML="Buy two Normal ones get one with your name for free!"
}


function orderNow() {
    let phone = "201005434513";
    let message = "Hello, I want to order a bracelet!";
    let url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
}