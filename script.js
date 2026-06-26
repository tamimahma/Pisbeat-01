/* ==========================================================
   PISBEAT FLOW JOURNAL
   SCRIPT.JS
   PART 1
========================================================== */

// =============================
// CONFIG
// =============================

let currentColor = "#FF69B4";

let svgDocument = null;

let history = [];

let redoHistory = [];

let selectedFlow = 0;

let dominantColor = "";

let colorCounter = {};

const colorMeaning = {

"#ff6fae":{
name:"Pink",
story:"You are expressing love, kindness and emotional warmth today."
},

"#ff8a65":{
name:"Orange",
story:"You are energetic, enthusiastic and ready for new experiences."
},

"#ffd54f":{
name:"Yellow",
story:"You are optimistic, joyful and full of hope."
},

"#81c784":{
name:"Green",
story:"You are growing, healing and reconnecting with yourself."
},

"#4dd0e1":{
name:"Cyan",
story:"You are relaxed and emotionally refreshed."
},

"#64b5f6":{
name:"Blue",
story:"You are calm, thoughtful and emotionally balanced."
},

"#9575cd":{
name:"Purple",
story:"You are creative and imaginative today."
},

"#795548":{
name:"Brown",
story:"You seek stability, comfort and security."
},

"#ffffff":{
name:"White",
story:"You value peace, simplicity and fresh beginnings."
},

"#000000":{
name:"Black",
story:"You are reflecting deeply and embracing inner strength."
}

};

// =============================
// ELEMENTS
// =============================

const paletteButtons=document.querySelectorAll(".color");

const analysisBox=document.getElementById("analysisResult");

const music=document.getElementById("bgMusic");

const musicBtn=document.getElementById("musicBtn");

// =============================
// SVG LOAD
// =============================

const svgObject=document.getElementById("coloringSVG");

svgObject.addEventListener("load",()=>{

svgDocument=svgObject.contentDocument;

initializeSVG();

});

// =============================
// INITIALIZE SVG
// =============================

function initializeSVG(){

const shapes=svgDocument.querySelectorAll(

"path,polygon,circle,ellipse,rect"

);

shapes.forEach(shape=>{

shape.style.cursor="pointer";

shape.addEventListener("click",()=>{

paintShape(shape);

});

});

}

// =============================
// PALETTE
// =============================

paletteButtons.forEach(button=>{

button.addEventListener("click",()=>{

paletteButtons.forEach(c=>{

c.classList.remove("selected");

});

button.classList.add("selected");

currentColor=button.dataset.color.toLowerCase();

});

});

// =============================
// PAINT SHAPE
// =============================

function paintShape(shape){

const oldColor=shape.getAttribute("fill")||"#ffffff";

history.push({

element:shape,

oldColor:oldColor,

newColor:currentColor

});

redoHistory=[];

shape.setAttribute("fill",currentColor);

countColor(currentColor);

updateColorStory();

}

// =============================
// COUNT COLOR
// =============================

function countColor(color){

if(!colorCounter[color]){

colorCounter[color]=0;

}

colorCounter[color]++;

}

// =============================
// DOMINANT COLOR
// =============================

function getDominantColor(){

let max=0;

let winner="";

for(let key in colorCounter){

if(colorCounter[key]>max){

max=colorCounter[key];

winner=key;

}

}

dominantColor=winner;

}

// =============================
// UPDATE STORY
// =============================

function updateColorStory(){

getDominantColor();

if(!dominantColor)return;

const info=colorMeaning[dominantColor];

if(!info)return;

analysisBox.innerHTML=`

<div class="story-icon">🎨</div>

<h4>${info.name}</h4>

<p>${info.story}</p>

`;

}

// =============================
// MUSIC
// =============================

let musicStarted=false;

function startMusic(){

if(musicStarted)return;

music.play().catch(()=>{});

musicStarted=true;

}

document.body.addEventListener(

"click",

startMusic,

{once:true}

);

// =============================
// MUSIC BUTTON
// =============================

musicBtn.addEventListener("click",()=>{

if(music.paused){

music.play();

musicBtn.innerHTML="🔊";

}

else{

music.pause();

musicBtn.innerHTML="🔈";

}

});
/* ==========================================================
   PART 2
   Undo • Redo • Reset • Flow Meter
==========================================================*/

// ======================================
// UNDO
// ======================================

const undoBtn=document.getElementById("undoBtn");

undoBtn.addEventListener("click",undo);

function undo(){

if(history.length===0)return;

const last=history.pop();

redoHistory.push({

element:last.element,

oldColor:last.oldColor,

newColor:last.newColor

});

last.element.setAttribute(

"fill",

last.oldColor

);

recalculateColors();

}

// ======================================
// REDO
// ======================================

const redoBtn=document.getElementById("redoBtn");

redoBtn.addEventListener("click",redo);

function redo(){

if(redoHistory.length===0)return;

const last=redoHistory.pop();

history.push(last);

last.element.setAttribute(

"fill",

last.newColor

);

recalculateColors();

}

// ======================================
// RESET
// ======================================

const resetBtn=document.getElementById("resetBtn");

resetBtn.addEventListener("click",resetColoring);

function resetColoring(){

if(!svgDocument)return;

if(!confirm("Reset all coloring?"))return;

const shapes=svgDocument.querySelectorAll(

"path,polygon,circle,ellipse,rect"

);

shapes.forEach(shape=>{

shape.setAttribute(

"fill",

"#ffffff"

);

});

history=[];

redoHistory=[];

colorCounter={};

dominantColor="";

analysisBox.innerHTML=`

<div class="story-icon">🎨</div>

<h4>Start Coloring</h4>

<p>

Your emotional color story will appear here
after you finish coloring.

</p>

`;

}

// ======================================
// RECALCULATE COLORS
// ======================================

function recalculateColors(){

colorCounter={};

if(!svgDocument)return;

const shapes=svgDocument.querySelectorAll(

"path,polygon,circle,ellipse,rect"

);

shapes.forEach(shape=>{

const fill=(shape.getAttribute("fill")||"").toLowerCase();

if(colorMeaning[fill]){

if(!colorCounter[fill]){

colorCounter[fill]=0;

}

colorCounter[fill]++;

}

});

updateColorStory();

}

// ======================================
// FLOW METER
// ======================================

const stars=document.querySelectorAll(".star");

stars.forEach(star=>{

star.addEventListener("mouseenter",()=>{

const value=parseInt(star.dataset.value);

highlightStars(value);

});

star.addEventListener("mouseleave",()=>{

highlightStars(selectedFlow);

});

star.addEventListener("click",()=>{

selectedFlow=parseInt(star.dataset.value);

document.getElementById("flowRating").value=selectedFlow;

highlightStars(selectedFlow);

});

});

// ======================================
// STAR HIGHLIGHT
// ======================================

function highlightStars(value){

stars.forEach(star=>{

const v=parseInt(star.dataset.value);

if(v<=value){

star.classList.add("active");

}

else{

star.classList.remove("active");

}

});

}

// ======================================
// TOUCH SUPPORT
// ======================================

// supaya HP juga bisa klik bintang

stars.forEach(star=>{

star.addEventListener("touchstart",e=>{

e.preventDefault();

selectedFlow=parseInt(star.dataset.value);

document.getElementById("flowRating").value=selectedFlow;

highlightStars(selectedFlow);

});

});

// ======================================
// PALETTE TOUCH SUPPORT
// ======================================

paletteButtons.forEach(button=>{

button.addEventListener("touchstart",e=>{

e.preventDefault();

paletteButtons.forEach(c=>{

c.classList.remove("selected");

});

button.classList.add("selected");

currentColor=button.dataset.color.toLowerCase();

});

});

// ======================================
// START DEFAULT COLOR
// ======================================

paletteButtons[0].classList.add("selected");

currentColor=paletteButtons[0].dataset.color.toLowerCase();
/* ==========================================================
   PART 3
   Download PNG • Advanced Color Story
==========================================================*/

// ======================================
// DOWNLOAD PNG
// ======================================

const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", downloadArtwork);

function downloadArtwork(){

    if(!svgDocument){
        alert("SVG belum selesai dimuat.");
        return;
    }

    const svgElement = svgDocument.documentElement;

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);

    const svgBlob = new Blob(
        [svgString],
        {type:"image/svg+xml;charset=utf-8"}
    );

    const url = URL.createObjectURL(svgBlob);

    const img = new Image();

    img.onload = function(){

        const canvas = document.createElement("canvas");

        canvas.width = img.width * 2;
        canvas.height = img.height * 2;

        const ctx = canvas.getContext("2d");

        ctx.scale(2,2);

        ctx.fillStyle="#FFFFFF";
        ctx.fillRect(0,0,img.width,img.height);

        ctx.drawImage(img,0,0);

        URL.revokeObjectURL(url);

        const link=document.createElement("a");

        const now=new Date();

        const fileName=
        "PISBEAT_"+
        now.getFullYear()+"-"+
        String(now.getMonth()+1).padStart(2,"0")+"-"+
        String(now.getDate()).padStart(2,"0")+"_"+
        String(now.getHours()).padStart(2,"0")+"-"+
        String(now.getMinutes()).padStart(2,"0")+
        ".png";

        link.download=fileName;

        link.href=canvas.toDataURL("image/png");

        link.click();

    }

    img.src=url;

}

// ======================================
// ADVANCED COLOR STORY
// ======================================

function updateColorStory(){

    getDominantColor();

    if(!dominantColor)return;

    const info=colorMeaning[dominantColor];

    if(!info)return;

    const totalColors=
    Object.keys(colorCounter).length;

    let personality="";

    if(totalColors<=2){

        personality=
        "You focused on only a few colors, showing consistency and emotional clarity.";

    }

    else if(totalColors<=5){

        personality=
        "You explored several colors, suggesting emotional flexibility and creativity.";

    }

    else{

        personality=
        "Your artwork uses many colors, reflecting curiosity, openness and rich imagination.";

    }

    analysisBox.innerHTML=`

    <div class="story-icon">🎨</div>

    <h4>${info.name}</h4>

    <p>

    <strong>Dominant Emotion</strong>

    <br><br>

    ${info.story}

    <br><br>

    ${personality}

    </p>

    `;

}

// ======================================
// COUNT FILLED AREAS
// ======================================

function getFilledAreaCount(){

    if(!svgDocument)return 0;

    let total=0;

    const shapes=svgDocument.querySelectorAll(

    "path,polygon,circle,ellipse,rect"

    );

    shapes.forEach(shape=>{

        const fill=
        (shape.getAttribute("fill")||"").toLowerCase();

        if(fill!=="#ffffff"){

            total++;

        }

    });

    return total;

}

// ======================================
// AUTO STORY UPDATE
// ======================================

setInterval(()=>{

    if(getFilledAreaCount()>0){

        updateColorStory();

    }

},1000);
/* ==========================================================
   PART 4
   Save Google Sheets
   Final
==========================================================*/

const saveBtn=document.getElementById("saveBtn");
const statusMessage=document.getElementById("statusMessage");

saveBtn.addEventListener("click",saveFlowJournal);

async function saveFlowJournal(){

const name=document.getElementById("name").value.trim();
const email=document.getElementById("email").value.trim();
const ageGroup=document.getElementById("ageGroup").value;
const status=document.getElementById("status").value;

const artworkTitle=document.getElementById("artworkTitle").value.trim();
const mood=document.getElementById("mood").value;

const reflectionAnswer=document.getElementById("reflectionAnswer").value.trim();

const gratitude=document.getElementById("gratitude").value.trim();

const diary=document.getElementById("diary").value.trim();

const consent=document.getElementById("consent").checked;

if(name===""){

statusMessage.style.color="#ff4d6d";
statusMessage.innerHTML="Please enter your name.";

return;

}

if(selectedFlow===0){

statusMessage.style.color="#ff4d6d";
statusMessage.innerHTML="Please rate your Flow Meter.";

return;

}

getDominantColor();

let story="";

if(colorMeaning[dominantColor]){

story=colorMeaning[dominantColor].story;

}

const payload={

name,

email,

ageGroup,

status,

artworkTitle,

mood,

flowRating:selectedFlow,

dominantColor,

colorAnalysis:story,

reflectionAnswer,

gratitude,

diary,

consent

};

statusMessage.style.color="#2F80ED";
statusMessage.innerHTML="Saving your Flow Journal...";

saveBtn.disabled=true;

try{

const response=await fetch(APPS_SCRIPT_URL,{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(payload)

});

const result=await response.json();

if(result.success){

statusMessage.style.color="#32B768";

statusMessage.innerHTML="🌈 Successfully saved!";

}

else{

statusMessage.style.color="#ff4d6d";

statusMessage.innerHTML="Failed to save.";

console.log(result);

}

}catch(error){

console.error(error);

statusMessage.style.color="#ff4d6d";

statusMessage.innerHTML="Connection error.";

}

saveBtn.disabled=false;

}

/* ==========================================================
AUTO PLAY MUSIC
==========================================================*/

window.addEventListener("load",()=>{

music.volume=.35;

music.play().catch(()=>{

document.body.addEventListener(

"click",

()=>{

music.play();

},

{once:true}

);

});

});

/* ==========================================================
WELCOME
==========================================================*/

console.log(

"%c🌈 PISBEAT Flow Journal Ready",

"font-size:20px;color:#ff66b3;font-weight:bold"

);

console.log(

"Version 1.0"

);

/* ==========================================================
END
==========================================================*/
