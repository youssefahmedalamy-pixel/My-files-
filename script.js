const password = "2171983";

function check() {

const pass = document.getElementById("pass").value;

if(pass === password){

document.getElementById("login").style.display="none";

document.getElementById("birthday").style.display="block";

startTyping();

}else{

document.getElementById("error").innerHTML="❌ كلمة المرور غير صحيحة";

}

}

// سلايدر الصور

const images=[

"1.jpg",



];

let index=0;

setInterval(()=>{

const photo=document.getElementById("photo");

if(photo){

index++;

if(index>=images.length){

index=0;

}

photo.src=images[index];

}

},3000);

// الرسالة

const text=

`كل سنة وأنتِ أجمل نعمة في حياتي. ❤️

ربنا يديكي الصحة والسعادة ويخليكي لينا دايمًا.

مهما أقول مش هقدر أوفيكي حقك، وجودك هو الأمان والسند.

كل سنة وأنتِ بخير يا أغلى وأحن أم في الدنيا. ❤️`;

let i=0;

function startTyping(){

const target=document.getElementById("typing");

target.innerHTML="";

i=0;

type();

}

function type(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i);

i++;

setTimeout(type,45);

}

}

// زر الحب

function showLove(){

document.getElementById("loveText").innerHTML=

"🌹 ربنا يخليكي ليا ويديكي الصحة والسعادة ويفرح قلبك دايمًا. بحبك جدًا ❤️";

}

// كونفيتي بسيط

for(let i=0;i<30;i++){

let heart=document.createElement("div");

heart.innerHTML=Math.random()>0.5?"❤️":"🌹";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-50px";

heart.style.fontSize=(20+Math.random()*20)+"px";

heart.style.animation=`fall ${5+Math.random()*5}s linear infinite`;

heart.style.animationDelay=Math.random()*5+"s";

heart.style.pointerEvents="none";

document.body.appendChild(heart);

}

const style=document.createElement("style");

style.innerHTML=`
@keyframes fall{

0%{

transform:translateY(-50px) rotate(0deg);

}

100%{

transform:translateY(120vh) rotate(360deg);

}

}
`;

document.head.appendChild(style);