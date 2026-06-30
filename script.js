// ======================================
// Romantic Birthday Website
// By Muneeb Randhawa ❤️
// ======================================

// Loader
window.onload = function () {

    setTimeout(() => {

        const loader = document.getElementById("loader");

        if(loader){

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

            },800);

        }

    },2000);

};

// ======================================
// Page Navigation
// ======================================

function nextPage(page){

    document.querySelectorAll(".page").forEach(p=>{

        p.classList.remove("active");

    });

    const current=document.getElementById("page"+page);

    if(current){

        current.classList.add("active");

    }

    updateTitle(page);

}

function restart(){

    document.querySelectorAll(".page").forEach(p=>{

        p.classList.remove("active");

    });

    document.getElementById("page1").classList.add("active");

    updateTitle(1);

}

// ======================================
// Typing Effect
// ======================================

const message=

"Every heartbeat reminds me how lucky I am to have someone as wonderful as you. Thank you for making my life brighter, happier, and more meaningful. Happy Birthday My Beautiful Girl ❤️";

let index=0;

function typeWriter(){

    const typing=document.querySelector(".typing");

    if(!typing) return;

    if(index<message.length){

        typing.innerHTML+=message.charAt(index);

        index++;

        setTimeout(typeWriter,40);

    }

}

setTimeout(typeWriter,2200);

// ======================================
// Floating Hearts
// ======================================

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"%";

    heart.style.fontSize=(20+Math.random()*25)+"px";

    heart.style.animationDuration=(5+Math.random()*5)+"s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,350);
// ======================================
// Background Music (Improved)
// ======================================

const music = document.getElementById("bgMusic");

function startMusic() {

    if (!music) return;

    music.volume = 0.4;

    const playPromise = music.play();

    if (playPromise !== undefined) {
        playPromise.catch(() => {});
    }

    document.removeEventListener("click", startMusic);
    document.removeEventListener("touchstart", startMusic);

}

document.addEventListener("click", startMusic);
document.addEventListener("touchstart", startMusic);

// ======================================
// Sparkles ✨
// ======================================

function createSparkle(){

    const sparkle=document.createElement("div");

    sparkle.innerHTML="✨";

    sparkle.style.position="fixed";
    sparkle.style.left=Math.random()*window.innerWidth+"px";
    sparkle.style.top=Math.random()*window.innerHeight+"px";
    sparkle.style.fontSize=(12+Math.random()*18)+"px";
    sparkle.style.pointerEvents="none";
    sparkle.style.zIndex="999";
    sparkle.style.opacity="1";
    sparkle.style.transition="2s";

    document.body.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.style.opacity="0";
        sparkle.style.transform="translateY(-40px) scale(1.5)";

    },100);

    setTimeout(()=>{

        sparkle.remove();

    },2000);

}

setInterval(createSparkle,600);

// ======================================
// Birthday Popup
// ======================================

setTimeout(()=>{

alert("🎉 Happy Birthday Dear Amna Mubeen Warraich ❤️\n\nMay Allah bless you with endless happiness, success and beautiful memories.\n\nWith Love ❤️\nMuneeb Randhawa");

},3500);
// ======================================
// Page Fade Animation
// ======================================

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

        document.body.style.transition = "opacity .35s";

        document.body.style.opacity = "0.96";

        setTimeout(() => {

            document.body.style.opacity = "1";

        }, 300);

    });

});

// ======================================
// Browser Tab Title
// ======================================

const titles = [
    "❤️ Hi My Pretty Girl",
    "💌 Dear Amna",
    "🌹 You Are Special",
    "🎁 One More Thing",
    "🎂 Happy Birthday My Girl"
];

function updateTitle(page){

    if(page >= 1 && page <= titles.length){
        document.title = titles[page - 1];
    }

}

updateTitle(1);

// ======================================
// Music Resume on Visibility Change
// ======================================

document.addEventListener("visibilitychange", () => {

    if (!music) return;

    if (!document.hidden) {
        music.play().catch(() => {});
    }

});

// ======================================
// Keyboard Support
// ======================================

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {

        const current = document.querySelector(".page.active");

        if (!current) return;

        const currentNo = parseInt(current.id.replace("page", ""));

        if (currentNo < 5) {
            nextPage(currentNo + 1);
        }

    }

});

// ======================================
// Console Message ❤️
// ======================================

console.log("%cHappy Birthday Amna Mubeen Warraich ❤️", "color:#ff2f74;font-size:22px;font-weight:bold;");
console.log("%cMade with Love by Muneeb Randhawa", "color:#ff69b4;font-size:16px;");