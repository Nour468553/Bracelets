function Buy(){
    let phonenum = "2001021506313";
    let message = "Hello id like to order";
    let url = "https://wa.me/" + phonenum +"?text=" + encodeURIComponent(message);
    window.open(url,"_blank")
}