const stars = document.getElementById("stars");
const storyText = document.getElementById("storyText");
const name = document.getElementById("name");
const startBtn = document.getElementById("startBtn");
gsap.set("#startBtn", {
    opacity: 0
});

// Create Stars
for (let i = 0; i < 250; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    // Random animation timing
    star.style.animationDelay = (Math.random() * 5) + "s";
    star.style.animationDuration = (2 + Math.random() * 5) + "s";

    // Random brightness
    star.style.opacity = (0.3 + Math.random() * 0.7);

    stars.appendChild(star);

}

// Cinematic Intro
window.onload = () => {

    gsap.from("#stars",{
        opacity:0,
        duration:2
    });

    setTimeout(() => {

        storyText.style.opacity = "1";
        typeWriter("Every star has a story. Tonight, one shines a little brighter...");

    },1200);

};

function typeWriter(text) {

    let i = 0;

    const timer = setInterval(() => {

        storyText.textContent += text.charAt(i);

        i++;

        if (i >= text.length) {

            clearInterval(timer);

           setTimeout(() => {

    gsap.to("#name",{
        opacity:1,
        y:-10,
        duration:2,
        ease:"power2.out"
    });

},1200);

setTimeout(() => {

    gsap.to("#startBtn",{
        opacity:1,
        y:0,
        duration:1.5,
        ease:"power2.out"
    });

},2200);

        }

    }, 45);

}

startBtn.addEventListener("click", () => {

    gsap.to(".container", {
        opacity: 0,
        y: -30,
        duration: 1
    });

    gsap.to("#stars", {
        opacity: 0,
        duration: 1
    });

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1000);

});