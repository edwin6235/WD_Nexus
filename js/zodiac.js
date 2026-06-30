/*======================================================
 WD GANN NEXUS PRO
 Phase 1 - Part 4.3A
 SVG Zodiac Wheel Generator
======================================================*/

"use strict";

/*===========================================
 SVG REFERENCES
===========================================*/

const svg = document.getElementById("zodiacSVG");

const degreeRing = document.getElementById("degreeRing");
const zodiacSigns = document.getElementById("zodiacSigns");
const houseLines = document.getElementById("houseLines");
const planetLayer = document.getElementById("planetLayer");
const aspectLayer = document.getElementById("aspectLayer");

const CENTER_X = 375;
const CENTER_Y = 375;

const OUTER_RADIUS = 330;
const INNER_RADIUS = 285;
const HOUSE_RADIUS = 225;


/*===========================================
 ZODIAC DATA
===========================================*/

const zodiac = [

{symbol:"♈",name:"Aries",color:"#f44336"},
{symbol:"♉",name:"Taurus",color:"#4caf50"},
{symbol:"♊",name:"Gemini",color:"#2196f3"},
{symbol:"♋",name:"Cancer",color:"#3f51b5"},
{symbol:"♌",name:"Leo",color:"#ff9800"},
{symbol:"♍",name:"Virgo",color:"#8bc34a"},
{symbol:"♎",name:"Libra",color:"#9c27b0"},
{symbol:"♏",name:"Scorpio",color:"#795548"},
{symbol:"♐",name:"Sagittarius",color:"#ff5722"},
{symbol:"♑",name:"Capricorn",color:"#607d8b"},
{symbol:"♒",name:"Aquarius",color:"#00bcd4"},
{symbol:"♓",name:"Pisces",color:"#3f51b5"}

];


/*===========================================
 SVG HELPER
===========================================*/

function createSVG(tag){

    return document.createElementNS(
        "http://www.w3.org/2000/svg",
        tag
    );

}


/*===========================================
 POLAR COORDINATES
===========================================*/

function polar(radius,angle){

    const rad=(angle-90)*Math.PI/180;

    return{

        x:CENTER_X+radius*Math.cos(rad),

        y:CENTER_Y+radius*Math.sin(rad)

    };

}


/*===========================================
 DEGREE RING
===========================================*/

function drawDegreeRing(){

    degreeRing.innerHTML="";

    for(let deg=0;deg<360;deg++){

        const major=deg%30===0;

        const cardinal=deg%90===0;

        const line=createSVG("line");

        const p1=polar(
            OUTER_RADIUS,
            deg
        );

        const p2=polar(
            OUTER_RADIUS-(major?22:10),
            deg
        );

        line.setAttribute("x1",p1.x);
        line.setAttribute("y1",p1.y);

        line.setAttribute("x2",p2.x);
        line.setAttribute("y2",p2.y);

        if(cardinal){

            line.setAttribute("class","cardinalDegree");

        }else if(major){

            line.setAttribute("class","majorDegree");

        }else{

            line.setAttribute("class","degreeLine");

        }

        degreeRing.appendChild(line);

        /* Label every 30° */

        if(major){

            const txt=createSVG("text");

            const pos=polar(
                OUTER_RADIUS+18,
                deg
            );

            txt.setAttribute("x",pos.x);

            txt.setAttribute("y",pos.y);

            txt.setAttribute("class","degreeText");

            txt.textContent=deg+"°";

            degreeRing.appendChild(txt);

        }

    }

}


/*===========================================
 ZODIAC SIGNS
===========================================*/

function drawZodiac(){

    zodiacSigns.innerHTML="";

    zodiac.forEach((z,index)=>{

        const angle=index*30+15;

        const symbolPos=polar(
            305,
            angle
        );

        const labelPos=polar(
            265,
            angle
        );

        const symbol=createSVG("text");

        symbol.setAttribute(
            "x",
            symbolPos.x
        );

        symbol.setAttribute(
            "y",
            symbolPos.y
        );

        symbol.setAttribute(
            "class",
            "zodiac-symbol"
        );

        symbol.setAttribute(
            "fill",
            z.color
        );

        symbol.textContent=z.symbol;

        zodiacSigns.appendChild(symbol);

        const label=createSVG("text");

        label.setAttribute(
            "x",
            labelPos.x
        );

        label.setAttribute(
            "y",
            labelPos.y
        );

        label.setAttribute(
            "class",
            "zodiac-label"
        );

        label.textContent=z.name;

        zodiacSigns.appendChild(label);

    });

}


/*===========================================
 HOUSE LINES
===========================================*/

function drawHouses(){

    houseLines.innerHTML="";

    for(let i=0;i<12;i++){

        const angle=i*30;

        const p=polar(
            HOUSE_RADIUS,
            angle
        );

        const line=createSVG("line");

        line.setAttribute(
            "x1",
            CENTER_X
        );

        line.setAttribute(
            "y1",
            CENTER_Y
        );

        line.setAttribute(
            "x2",
            p.x
        );

        line.setAttribute(
            "y2",
            p.y
        );

        line.setAttribute(
            "class",
            "houseLine"
        );

        houseLines.appendChild(line);

        const housePos=polar(
            175,
            angle+15
        );

        const txt=createSVG("text");

        txt.setAttribute(
            "x",
            housePos.x
        );

        txt.setAttribute(
            "y",
            housePos.y
        );

        txt.setAttribute(
            "class",
            "houseNumber"
        );

        txt.textContent=i+1;

        houseLines.appendChild(txt);

    }

}


/*===========================================
 ROTATION
===========================================*/

let rotation=0;

function rotateWheel(deg){

    rotation+=deg;

    svg.style.transform=
        `rotate(${rotation}deg)`;

}


/*===========================================
 ZOOM
===========================================*/

let zoom=1;

function zoomWheel(factor){

    zoom+=factor;

    if(zoom<0.5) zoom=0.5;

    if(zoom>2.5) zoom=2.5;

    svg.style.transform=
        `scale(${zoom}) rotate(${rotation}deg)`;

}


/*===========================================
 RESET
===========================================*/

function resetWheel(){

    rotation=0;

    zoom=1;

    svg.style.transform=
        "scale(1) rotate(0deg)";

}


/*===========================================
 TOOLBAR BUTTONS
===========================================*/

const buttons=document.querySelectorAll(
".wheel-toolbar button"
);

buttons[0].onclick=()=>{

    svg.classList.toggle("orbitGroup");

};

buttons[1].onclick=()=>{

    rotateWheel(15);

};

buttons[2].onclick=()=>{

    zoomWheel(.1);

};

buttons[3].onclick=()=>{

    zoomWheel(-.1);

};

buttons[4].onclick=()=>{

    resetWheel();

};


/*===========================================
 INITIALIZE
===========================================*/

drawDegreeRing();

drawZodiac();

drawHouses();

console.log(
"Zodiac Wheel Initialized"
);

/*======================================================
 WD GANN NEXUS PRO
 Phase 1 - Part 4.3B-1
 Planet Rendering Engine
======================================================*/

/*=========================================
 PLANET DATA
=========================================*/

const planets = [

{
    name:"Sun",
    symbol:"☉",
    longitude:98.45,
    css:"sunPlanet",
    radius:18
},

{
    name:"Moon",
    symbol:"☽",
    longitude:132.18,
    css:"moonPlanet",
    radius:16
},

{
    name:"Mercury",
    symbol:"☿",
    longitude:104.12,
    css:"mercuryPlanet",
    radius:15
},

{
    name:"Venus",
    symbol:"♀",
    longitude:86.42,
    css:"venusPlanet",
    radius:15
},

{
    name:"Mars",
    symbol:"♂",
    longitude:171.55,
    css:"marsPlanet",
    radius:16
},

{
    name:"Jupiter",
    symbol:"♃",
    longitude:91.61,
    css:"jupiterPlanet",
    radius:17
},

{
    name:"Saturn",
    symbol:"♄",
    longitude:336.44,
    css:"saturnPlanet",
    radius:17
},

{
    name:"Uranus",
    symbol:"♅",
    longitude:58.15,
    css:"uranusPlanet",
    radius:15
},

{
    name:"Neptune",
    symbol:"♆",
    longitude:354.33,
    css:"neptunePlanet",
    radius:15
},

{
    name:"Pluto",
    symbol:"♇",
    longitude:303.72,
    css:"plutoPlanet",
    radius:15
}

];


/*=========================================
 PLANET ORBIT
=========================================*/

const PLANET_RADIUS = 245;


/*=========================================
 LONGITUDE → POSITION
=========================================*/

function longitudeToPoint(longitude,radius=PLANET_RADIUS){

    const rad=(longitude-90)*Math.PI/180;

    return{

        x:CENTER_X+Math.cos(rad)*radius,

        y:CENTER_Y+Math.sin(rad)*radius

    };

}


/*=========================================
 SVG HELPERS
=========================================*/

function svgCircle(x,y,r,cls){

    const c=createSVG("circle");

    c.setAttribute("cx",x);

    c.setAttribute("cy",y);

    c.setAttribute("r",r);

    c.setAttribute("class",cls);

    return c;

}

function svgText(x,y,text,cls){

    const t=createSVG("text");

    t.setAttribute("x",x);

    t.setAttribute("y",y+7);

    t.setAttribute("text-anchor","middle");

    t.setAttribute("class",cls);

    t.textContent=text;

    return t;

}


/*=========================================
 CLEAR PLANETS
=========================================*/

function clearPlanets(){

    planetLayer.innerHTML="";

}


/*=========================================
 DRAW PLANETS
=========================================*/

function drawPlanets(){

    clearPlanets();

    planets.forEach((planet,index)=>{

        const p=longitudeToPoint(
            planet.longitude
        );

        const group=createSVG("g");

        group.setAttribute(
            "class",
            "planet-node planetGlow"
        );

        group.dataset.index=index;

        group.dataset.name=planet.name;

        group.dataset.longitude=planet.longitude;

        group.style.cursor="pointer";

        /* Circle */

        const circle=svgCircle(

            p.x,
            p.y,

            planet.radius,

            planet.css

        );

        /* Symbol */

        const symbol=svgText(

            p.x,
            p.y,

            planet.symbol,

            "planet-symbol"

        );

        group.appendChild(circle);

        group.appendChild(symbol);

        planetLayer.appendChild(group);

    });

}


/*=========================================
 UPDATE PLANET POSITION
=========================================*/

function setPlanetLongitude(name,newLongitude){

    const p=planets.find(x=>x.name===name);

    if(!p) return;

    p.longitude=((newLongitude%360)+360)%360;

    drawPlanets();

}


/*=========================================
 ROTATE PLANETS
=========================================*/

function rotatePlanets(step=.25){

    planets.forEach(p=>{

        p.longitude+=step;

        if(p.longitude>=360){

            p.longitude=0;

        }

    });

    drawPlanets();

}


/*=========================================
 RANDOMIZE
=========================================*/

function randomizePlanets(){

    planets.forEach(p=>{

        p.longitude=Math.random()*360;

    });

    drawPlanets();

}


/*=========================================
 LOAD SAMPLE POSITIONS
=========================================*/

function loadSampleChart(){

    drawPlanets();

}


/*=========================================
 OPTIONAL DEMO ANIMATION
=========================================*/

// Uncomment for continuous movement
//
// setInterval(()=>{
//
//     rotatePlanets(.10);
//
// },120);


/*=========================================
 INITIALIZE
=========================================*/

loadSampleChart();

console.log("Planet Rendering Engine Loaded");

/*======================================================
 WD GANN NEXUS PRO
 Phase 1 - Part 4.3B-2
 Planet Interaction Engine
======================================================*/

"use strict";

/*=========================================
 TOOLTIP
=========================================*/

const tooltip = document.createElement("div");
tooltip.className = "planetTooltip";
document.body.appendChild(tooltip);

/*=========================================
 ZODIAC SIGN LOOKUP
=========================================*/

const zodiacNames = [
    "Aries",
    "Taurus",
    "Gemini",
    "Cancer",
    "Leo",
    "Virgo",
    "Libra",
    "Scorpio",
    "Sagittarius",
    "Capricorn",
    "Aquarius",
    "Pisces"
];

function longitudeToSign(longitude){

    const signIndex = Math.floor(longitude / 30);

    return {
        sign: zodiacNames[signIndex],
        degree: (longitude % 30).toFixed(2)
    };

}

/*=========================================
 PLANET INFO PANEL
=========================================*/

const infoPanel = document.getElementById("planetInfo");

function updatePlanetInfo(planet){

    const pos = longitudeToSign(planet.longitude);

    infoPanel.innerHTML = `

    <div class="info-card">

        <h3>${planet.symbol} ${planet.name}</h3>

        <p><strong>Zodiac:</strong> ${pos.sign}</p>

        <p><strong>Longitude:</strong> ${planet.longitude.toFixed(2)}°</p>

        <p><strong>Position:</strong> ${pos.degree}° ${pos.sign}</p>

        <p><strong>Motion:</strong> Direct</p>

        <p><strong>Strength:</strong> ${80 + Math.floor(Math.random()*20)}%</p>

    </div>

    `;

}

/*=========================================
 SELECTION RING
=========================================*/

let selectionRing = null;

function clearSelection(){

    if(selectionRing){

        selectionRing.remove();

        selectionRing = null;

    }

}

function createSelection(group){

    clearSelection();

    const circle = group.querySelector("circle");

    const cx = Number(circle.getAttribute("cx"));
    const cy = Number(circle.getAttribute("cy"));
    const r = Number(circle.getAttribute("r"));

    selectionRing = svgCircle(

        cx,
        cy,
        r + 8,
        "selectionRing"

    );

    planetLayer.appendChild(selectionRing);

}

/*=========================================
 TOOLTIP EVENTS
=========================================*/

function attachPlanetEvents(){

    const nodes = document.querySelectorAll(".planet-node");

    nodes.forEach(node=>{

        node.addEventListener("mousemove",(e)=>{

            const index = Number(node.dataset.index);

            const p = planets[index];

            const sign = longitudeToSign(p.longitude);

            tooltip.innerHTML = `

                <strong>${p.symbol} ${p.name}</strong>

                ${sign.sign}<br>

                ${p.longitude.toFixed(2)}°

            `;

            tooltip.style.left = e.pageX + 15 + "px";

            tooltip.style.top = e.pageY + 15 + "px";

            tooltip.style.opacity = 1;

        });

        node.addEventListener("mouseleave",()=>{

            tooltip.style.opacity = 0;

        });

        node.addEventListener("click",()=>{

            const index = Number(node.dataset.index);

            const p = planets[index];

            updatePlanetInfo(p);

            createSelection(node);

        });

    });

}

/*=========================================
 REDRAW PLANETS WITH EVENTS
=========================================*/

const originalDrawPlanets = drawPlanets;

drawPlanets = function(){

    originalDrawPlanets();

    attachPlanetEvents();

};

/*=========================================
 INITIALIZE
=========================================*/

drawPlanets();

updatePlanetInfo(planets[0]);

console.log("Planet Interaction Engine Loaded");

/*======================================================
 WD GANN NEXUS PRO
 Phase 1 - Part 4.3B-3A.1
 Animation Engine Core
======================================================*/

"use strict";

/*=========================================
 ANIMATION STATE
=========================================*/

const animation = {

    running: false,

    frameId: null,

    lastTime: 0,

    speed: 1,

    fps: 60,

    delta: 0,

    interval: 1000 / 60

};

/*=========================================
 PLANET MOTION
=========================================*/

const planetMotion = {

    Sun: 0.9856,

    Moon: 13.1764,

    Mercury: 1.23,

    Venus: 1.18,

    Mars: 0.52,

    Jupiter: 0.083,

    Saturn: 0.033,

    Uranus: 0.012,

    Neptune: 0.006,

    Pluto: 0.004

};

/*=========================================
 NORMALIZE
=========================================*/

function normalizeDegree(value){

    value %= 360;

    if(value < 0){

        value += 360;

    }

    return value;

}

/*=========================================
 UPDATE PLANETS
=========================================*/

function updatePlanetPositions(deltaSeconds){

    planets.forEach((planet)=>{

        const speed =

            planetMotion[planet.name] || 0;

        planet.longitude = normalizeDegree(

            planet.longitude +

            speed *

            animation.speed *

            deltaSeconds

        );

    });

}

/*=========================================
 RENDER
=========================================*/

function renderScene(){

    drawPlanets();

}

/*=========================================
 FRAME LOOP
=========================================*/

function animationLoop(timestamp){

    if(!animation.running){

        return;

    }

    if(!animation.lastTime){

        animation.lastTime = timestamp;

    }

    animation.delta =

        timestamp -

        animation.lastTime;

    if(animation.delta >= animation.interval){

        const seconds =

            animation.delta / 1000;

        updatePlanetPositions(seconds);

        renderScene();

        animation.lastTime = timestamp;

    }

    animation.frameId =

        requestAnimationFrame(animationLoop);

}

/*=========================================
 START
=========================================*/

function startAnimation(){

    if(animation.running){

        return;

    }

    animation.running = true;

    animation.lastTime = 0;

    animation.frameId =

        requestAnimationFrame(animationLoop);

}

/*=========================================
 STOP
=========================================*/

function stopAnimation(){

    animation.running = false;

    cancelAnimationFrame(

        animation.frameId

    );

}

/*=========================================
 TOGGLE
=========================================*/

function toggleAnimation(){

    if(animation.running){

        stopAnimation();

    }else{

        startAnimation();

    }

}

/*=========================================
 SPEED
=========================================*/

function setAnimationSpeed(speed){

    animation.speed = speed;

}

/*=========================================
 TOOLBAR
=========================================*/

const toolbarButtons =

document.querySelectorAll(

".wheel-toolbar button"

);

if(toolbarButtons.length){

    toolbarButtons[0].onclick =

        toggleAnimation;

}

/*=========================================
 READY
=========================================*/

console.log(

"Animation Engine Ready"

);


/*======================================================
 WD GANN NEXUS PRO
 Phase 1 - Part 4.3B-3A.2.1
 Easing & Interpolation Engine
======================================================*/

"use strict";

/*=========================================
 EASING FUNCTIONS
=========================================*/

const Easing = {

    linear(t){
        return t;
    },

    easeInQuad(t){
        return t*t;
    },

    easeOutQuad(t){
        return t*(2-t);
    },

    easeInOutQuad(t){

        if(t<0.5){

            return 2*t*t;

        }

        return -1+(4-2*t)*t;

    },

    easeInCubic(t){

        return t*t*t;

    },

    easeOutCubic(t){

        t--;

        return t*t*t+1;

    },

    easeInOutCubic(t){

        if(t<0.5){

            return 4*t*t*t;

        }

        t--;

        return 1+4*t*t*t;

    }

};

/*=========================================
 PLANET ANIMATION CACHE
=========================================*/

const animationState = {};

planets.forEach(p=>{

    animationState[p.name]={

        current:p.longitude,

        target:p.longitude,

        velocity:0,

        easing:"easeInOutQuad"

    };

});

/*=========================================
 DEGREE LERP
=========================================*/

function lerpAngle(a,b,t){

    let diff=((b-a+540)%360)-180;

    return normalizeDegree(

        a+diff*t

    );

}

/*=========================================
 UPDATE TARGETS
=========================================*/

function syncAnimationTargets(){

    planets.forEach(p=>{

        animationState[p.name].target=

            normalizeDegree(p.longitude);

    });

}

/*=========================================
 INTERPOLATION
=========================================*/

function interpolatePlanets(alpha){

    planets.forEach(p=>{

        const state=

            animationState[p.name];

        const easing=

            Easing[state.easing]||

            Easing.linear;

        state.current=

            lerpAngle(

                state.current,

                state.target,

                easing(alpha)

            );

    });

}

/*=========================================
 GET INTERPOLATED POSITION
=========================================*/

function getAnimatedLongitude(name){

    if(animationState[name]){

        return animationState[name].current;

    }

    const p=

        planets.find(x=>x.name===name);

    return p ? p.longitude : 0;

}

/*=========================================
 DRAW USING INTERPOLATION
=========================================*/

const originalLongitudeFunction=

longitudeToPoint;

longitudeToPoint=function(longitude,radius=PLANET_RADIUS){

    return originalLongitudeFunction(

        longitude,

        radius

    );

};

function drawAnimatedPlanets(){

    clearPlanets();

    planets.forEach((planet,index)=>{

        const lon=

            getAnimatedLongitude(

                planet.name

            );

        const pos=

            longitudeToPoint(

                lon

            );

        const group=createSVG("g");

        group.setAttribute(

            "class",

            "planet-node planetGlow"

        );

        group.dataset.index=index;

        group.dataset.name=planet.name;

        group.dataset.longitude=lon;

        const circle=svgCircle(

            pos.x,

            pos.y,

            planet.radius,

            planet.css

        );

        const symbol=svgText(

            pos.x,

            pos.y,

            planet.symbol,

            "planet-symbol"

        );

        group.appendChild(circle);

        group.appendChild(symbol);

        planetLayer.appendChild(group);

    });

    attachPlanetEvents();

}

/*=========================================
 OVERRIDE RENDER
=========================================*/

renderScene=function(){

    syncAnimationTargets();

    interpolatePlanets(0.18);

    drawAnimatedPlanets();

};

/*=========================================
 INTERPOLATION TEST
=========================================*/

console.log(

"Interpolation Engine Loaded"

);


