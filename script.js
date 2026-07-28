// Sticky Header

window.addEventListener("scroll", function () {

const header = document.querySelector("header");

if(window.scrollY > 50){

header.style.background="#0c4722";
header.style.boxShadow="0 5px 15px rgba(0,0,0,.3)";

}else{

header.style.background="#176b35";
header.style.boxShadow="none";

}

});


// Contact Form

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank You! Your message has been sent successfully.");

form.reset();

});

}


// Back To Top Button

const topBtn = document.createElement("button");

topBtn.innerHTML="↑";

topBtn.style.position="fixed";
topBtn.style.bottom="20px";
topBtn.style.right="20px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.border="none";
topBtn.style.borderRadius="50%";
topBtn.style.background="#176b35";
topBtn.style.color="white";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.zIndex="1000";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// WhatsApp Button

const whatsapp=document.createElement("a");

whatsapp.href="https://wa.me/919546004169";

whatsapp.target="_blank";

whatsapp.innerHTML="<i class='fa-brands fa-whatsapp'></i>";

whatsapp.style.position="fixed";
whatsapp.style.bottom="90px";
whatsapp.style.right="20px";
whatsapp.style.width="60px";
whatsapp.style.height="60px";
whatsapp.style.background="#25D366";
whatsapp.style.color="white";
whatsapp.style.display="flex";
whatsapp.style.justifyContent="center";
whatsapp.style.alignItems="center";
whatsapp.style.fontSize="30px";
whatsapp.style.borderRadius="50%";
whatsapp.style.textDecoration="none";
whatsapp.style.boxShadow="0 5px 15px rgba(0,0,0,.3)";
whatsapp.style.zIndex="1000";

document.body.appendChild(whatsapp);


// Scroll Animation

const items=document.querySelectorAll(".card,.benefit-box div,.gallery-grid img");

function reveal(){

items.forEach(item=>{

const top=item.getBoundingClientRect().top;

if(top<window.innerHeight-100){

item.style.opacity="1";

item.style.transform="translateY(0)";

}

});

}

items.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(40px)";

item.style.transition=".7s";

});

window.addEventListener("scroll",reveal);

reveal();