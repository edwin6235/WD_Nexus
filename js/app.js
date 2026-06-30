/*==================================================
 WD GANN NEXUS PRO
 Phase 1 - Part 3
 app.js
===================================================*/

"use strict";

/*=========================================
 DARK / LIGHT MODE
=========================================*/

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML="☀️ Light Mode";

    }else{

        themeBtn.innerHTML="🌙 Dark Mode";

    }

});


/*=========================================
 LIVE CLOCK
=========================================*/

const clock=document.querySelector(".clock");

function updateClock(){

    const now=new Date();

    const time=now.toLocaleTimeString();

    clock.innerHTML=time;

}

setInterval(updateClock,1000);

updateClock();


/*=========================================
 PLANET DATA
=========================================*/

const planets=[

{
name:"Sun",
icon:"☉",
sign:"Cancer",
degree:"08°14'",
speed:"+0.95°",
strength:92,
color:"#ff9800"
},

{
name:"Moon",
icon:"☽",
sign:"Virgo",
degree:"18°44'",
speed:"+13.2°",
strength:86,
color:"#90caf9"
},

{
name:"Mercury",
icon:"☿",
sign:"Leo",
degree:"02°31'",
speed:"+1.12°",
strength:76,
color:"#8bc34a"
},

{
name:"Venus",
icon:"♀",
sign:"Gemini",
degree:"27°15'",
speed:"+1.19°",
strength:83,
color:"#e91e63"
},

{
name:"Mars",
icon:"♂",
sign:"Virgo",
degree:"11°08'",
speed:"+0.63°",
strength:79,
color:"#f44336"
},

{
name:"Jupiter",
icon:"♃",
sign:"Cancer",
degree:"06°12'",
speed:"+0.08°",
strength:95,
color:"#ff5722"
},

{
name:"Saturn",
icon:"♄",
sign:"Pisces",
degree:"01°09'",
speed:"R",
strength:61,
color:"#607d8b"
},

{
name:"Uranus",
icon:"♅",
sign:"Taurus",
degree:"29°11'",
speed:"+0.03°",
strength:57,
color:"#26c6da"
},

{
name:"Neptune",
icon:"♆",
sign:"Pisces",
degree:"02°19'",
speed:"R",
strength:64,
color:"#7e57c2"
},

{
name:"Pluto",
icon:"♇",
sign:"Aquarius",
degree:"03°17'",
speed:"R",
strength:70,
color:"#795548"
}

];


/*=========================================
 PLANET CARDS
=========================================*/

const planetContainer=document.getElementById("planetCards");

function drawPlanets(){

planetContainer.innerHTML="";

planetContainer.style.border="none";
planetContainer.style.display="grid";
planetContainer.style.gridTemplateColumns="repeat(auto-fit,minmax(150px,1fr))";
planetContainer.style.gap="15px";
planetContainer.style.height="auto";

planets.forEach((planet)=>{

const card=document.createElement("div");

card.className="planet-card";

card.innerHTML=`

<div class="planet-icon">${planet.icon}</div>

<h3>${planet.name}</h3>

<p>${planet.sign}</p>

<p>${planet.degree}</p>

<p>${planet.speed}</p>

<div class="progress">

<div class="progress-fill"

style="width:${planet.strength}%">

</div>

</div>

<small>${planet.strength}% Strength</small>

`;

planetContainer.appendChild(card);

});

}

drawPlanets();


/*=========================================
 MARKET BIAS
=========================================*/

const marketBias=document.querySelector(".top-cards .card h1");

const biasList=[

"BULLISH",

"BEARISH",

"NEUTRAL"

];

let biasIndex=0;

setInterval(()=>{

biasIndex++;

if(biasIndex>=biasList.length){

biasIndex=0;

}

marketBias.innerHTML=biasList[biasIndex];

},8000);


/*=========================================
 SOLAR SYSTEM ANIMATION
=========================================*/

const solar=document.getElementById("solarSystem");

function createSolar(){

solar.innerHTML="";

solar.style.position="relative";
solar.style.height="400px";
solar.style.border="none";
solar.style.background="#050b18";
solar.style.borderRadius="20px";
solar.style.overflow="hidden";

const sun=document.createElement("div");

sun.className="sun";

sun.innerHTML="☉";

solar.appendChild(sun);

const orbitSizes=[70,110,150,190,230,270,310,350];

orbitSizes.forEach((size,index)=>{

const orbit=document.createElement("div");

orbit.className="orbit";

orbit.style.width=size+"px";
orbit.style.height=size+"px";

const planet=document.createElement("div");

planet.className="planet";

planet.innerHTML=planets[index+1].icon;

planet.style.animationDuration=(5+index*2)+"s";

orbit.appendChild(planet);

solar.appendChild(orbit);

});

}

createSolar();


/*=========================================
 PANEL FADE-IN
=========================================*/

const panels=document.querySelectorAll(".panel");

const observer=new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.style.opacity=1;

entry.target.style.transform="translateY(0px)";

}

});

});

panels.forEach((panel)=>{

panel.style.opacity=0;

panel.style.transform="translateY(50px)";

panel.style.transition="0.8s";

observer.observe(panel);

});


/*=========================================
 SIMPLE ASPECT TABLE
=========================================*/

const aspects=[

["☉","☿","Conjunction","92%"],

["☽","♀","Trine","81%"],

["♂","♄","Square","63%"],

["♃","☉","Sextile","76%"],

["☿","♆","Opposition","54%"]

];

const astro=document.getElementById("astroSR");

astro.style.border="none";

astro.innerHTML=`

<table style="width:100%;border-collapse:collapse">

<thead>

<tr>

<th>Planet</th>

<th>Aspect</th>

<th>Strength</th>

</tr>

</thead>

<tbody>

${aspects.map(a=>`

<tr>

<td>${a[0]} ${a[2]} ${a[1]}</td>

<td>${a[2]}</td>

<td>${a[3]}</td>

</tr>

`).join("")}

</tbody>

</table>

`;


/*=========================================
 GANN LEVELS
=========================================*/

const gann=document.getElementById("gannLevels");

gann.style.border="none";

const levels=[];

let base=25000;

for(let i=10;i>=1;i--){

levels.push({

name:"R"+i,

price:(base+(i*125)).toFixed(2)

});

}

levels.push({

name:"BASE",

price:base.toFixed(2)

});

for(let i=1;i<=10;i++){

levels.push({

name:"S"+i,

price:(base-(i*125)).toFixed(2)

});

}

gann.innerHTML=`

<table style="width:100%;border-collapse:collapse">

<thead>

<tr>

<th>Level</th>

<th>Price</th>

</tr>

</thead>

<tbody>

${levels.map(l=>`

<tr>

<td>${l.name}</td>

<td>${l.price}</td>

</tr>

`).join("")}

</tbody>

</table>

`;


/*=========================================
 TIME CYCLES
=========================================*/

const tc=document.getElementById("timeCycles");

tc.style.border="none";

const times=[

"09:15",

"10:06",

"10:42",

"11:49",

"13:35",

"14:48",

"15:06"

];

tc.innerHTML=times.map(t=>`

<div style="padding:10px;
margin:8px;
background:#ff9800;
color:white;
border-radius:10px;
text-align:center;
font-weight:bold">

${t}

</div>

`).join("");

console.log("WD GANN NEXUS PRO Loaded Successfully");