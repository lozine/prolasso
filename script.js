const playBtn = document.getElementById("playBtn");
const audio = document.getElementById("audio");
const audio2 = document.getElementById("audio2");
const easterEgg = document.getElementById("easterEgg");
const counterEl = document.getElementById("counter");
const pointing = document.getElementById("pointingMeme");
const eSound = document.getElementById("eSound");
const eOverlay = document.getElementById("eOverlay");
const villager = document.getElementById("villagerMurrone");
const villagerAudio = document.getElementById("villagerAudio");
const metalPipeBtn = document.getElementById("metalPipeBtn");
const metalPipeAudio = document.getElementById("metalPipeAudio");
const rickVideo = document.getElementById("rickVideo");
const skipRick = document.getElementById("skipRick");
const idleOverlay = document.getElementById("idleOverlay");
const vineBoom = document.getElementById("vineBoom");
const body = document.body;

let rickLock = false;
let skipTimer = null;
let idleTimer = null;

let plays = parseInt(localStorage.getItem("playCount") || 0);
counterEl.textContent = plays;

const colors = ["red","orange","yellow","green","cyan","blue","purple","pink","lime","white"];
let bgFlash = null;
let numFlash = null;
let villagerActive = false;

function startBgFlash(){
    stopBgFlash();
    let i=0;
    bgFlash = setInterval(()=>{
        body.style.backgroundColor = colors[i++ % colors.length];
    },100);
}
function stopBgFlash(){
    clearInterval(bgFlash);
    body.style.backgroundColor="#f0f0f0";
}
function startNumFlash(){
    stopNumFlash();
    let i=0;
    numFlash = setInterval(()=>{
        counterEl.style.color = colors[i++ % colors.length];
    },100);
}
function stopNumFlash(){
    clearInterval(numFlash);
    counterEl.style.color="#333";
}

if(plays>0 && plays%50===0){
    pointing.style.display="block";
    startNumFlash();
}

function endRick(){
    rickVideo.pause();
    rickVideo.style.display = "none";
    skipRick.style.display = "none";
    rickLock = false;
    clearTimeout(skipTimer);
}

playBtn.addEventListener("click",()=>{
    if(rickLock) return;
    if(villagerActive) return;

    stopBgFlash();
    stopNumFlash();

    if(!audio.paused || !easterEgg.paused || !villagerAudio.paused || !audio2.paused) return;

    let chance = Math.random();

    if(chance < 0.01){
        rickLock = true;
        rickVideo.currentTime = 0;
        rickVideo.muted = false;
        rickVideo.style.display = "block";
        rickVideo.play();

        skipRick.style.display = "none";
        clearTimeout(skipTimer);
        skipTimer = setTimeout(()=>{
            skipRick.style.display = "block";
        },5000);

        return;
    }

    if(chance < 0.02){
        villagerActive = true;
        villager.style.display="block";
        villagerAudio.currentTime=0;
        villagerAudio.play();
        return;
    }

    if(chance < 0.03){
        easterEgg.currentTime=0;
        easterEgg.play();
        startBgFlash();
    }
    else if(chance < 0.035){
        audio2.currentTime = 0;
        audio2.play();
    }
    else{
        audio.currentTime=0;
        audio.play();
    }

    plays++;
    counterEl.textContent=plays;
    localStorage.setItem("playCount",plays);

    if(plays>0 && plays%50===0){
        pointing.style.display="block";
        startNumFlash();
    }else{
        pointing.style.display="none";
    }
});

villager.addEventListener("click",()=>{
    if(villagerAudio.ended){
        villager.style.display="none";
        villagerActive = false;
    }
});

skipRick.addEventListener("click",()=>{
    endRick();
});

rickVideo.addEventListener("ended",()=>{
    endRick();
});

document.addEventListener("keydown",(e)=>{
    if(e.key.toLowerCase()==="e"){
        eSound.currentTime=0;
        eSound.play();

        eOverlay.style.transition="none";
        eOverlay.style.opacity="1";
        eOverlay.style.backgroundImage="url('E.jpg')";
        void eOverlay.offsetWidth;
        eOverlay.style.transition="opacity 3s linear";
        eOverlay.style.opacity="0";
    }
});

let lastBgClick = 0;
body.addEventListener("click",(e)=>{
    if(e.target!==body) return;
    const now = Date.now();
    if(now-lastBgClick<300){
        window.open("https://www.youtube.com/watch?v=q8BoMMuMND8","_blank");
    }
    lastBgClick = now;
});

metalPipeBtn.addEventListener("click",()=>{
    metalPipeAudio.currentTime=0;
    metalPipeAudio.play();
});

// --- IDLE EASTER ---

function resetIdle(){
    clearTimeout(idleTimer);
    idleTimer = setTimeout(showIdleEaster,30000);
}

function showIdleEaster(){
    const imgs = ["random1.jpg","random2.jpg","random3.jpg","random4.jpg","random5.jpg"];
    const img = imgs[Math.floor(Math.random()*imgs.length)];

    idleOverlay.style.transition="none";
    idleOverlay.style.opacity="1";
    idleOverlay.style.backgroundImage = `url('${img}')`;
    vineBoom.currentTime=0;
    vineBoom.play();

    void idleOverlay.offsetWidth;
    idleOverlay.style.transition="opacity 3s linear";
    idleOverlay.style.opacity = "0";

    resetIdle();
}

["click","keydown","mousemove","touchstart"].forEach(ev=>{
    document.addEventListener(ev, resetIdle);
});

resetIdle();


