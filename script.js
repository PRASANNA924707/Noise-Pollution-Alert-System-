const db=document.getElementById("dbValue");
const status=document.getElementById("status");
const sensor=document.getElementById("sensor");

let running=false;

function startMonitoring(){

if(running) return;

running=true;

setInterval(()=>{

let value=Math.floor(Math.random()*45)+35;

db.innerHTML=value;

sensor.style.transform=
`translateX(${Math.random()*120-60}px)`;

if(value<50){

status.innerHTML="NORMAL";
status.style.background="#2e7d32";

}

else if(value<65){

status.innerHTML="WARNING";
status.style.background="#d98c00";

}

else{

status.innerHTML="HIGH ALERT";
status.style.background="#b00020";

}

},1200);

}


/* Console Info */

console.log("NOISE POLLUTION ALERT SYSTEM");
console.log("TEAM 2");

console.log("25JN1A4306 - O. Hema Sri");
console.log("25JN1A4307 - N. Rupasri");
console.log("25JN1A4308 - K. Pranathi");
console.log("25JN1A4309 - A. Saranya");
console.log("25JN1A4310 - S. Sravya");
