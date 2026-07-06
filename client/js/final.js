// ===============================
// Create Background Stars
// ===============================

const stars = document.getElementById("stars");

for (let i = 0; i < 250; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 5 + "s";
    star.style.animationDuration = (2 + Math.random() * 4) + "s";

    stars.appendChild(star);

}

// ===============================
// Floating Golden Particles
// ===============================

const particles = document.getElementById("particles");

for (let i = 0; i < 35; i++) {

    const p = document.createElement("div");

    p.className = "particle";

    p.style.left = Math.random() * 100 + "%";
    p.style.top = Math.random() * 100 + "%";

    particles.appendChild(p);

    gsap.to(p, {

        y: -120 - Math.random() * 150,

        x: Math.random() * 120 - 60,

        opacity: 0,

        duration: 6 + Math.random() * 4,

        repeat: -1,

        delay: Math.random() * 6,

        ease: "none"

    });

}

// ===============================
// Story Animation
// ===============================

const lines = document.querySelectorAll(".line");
const birthdayTitle = document.getElementById("birthdayTitle");
const signature = document.querySelector(".signature");
const heart = document.querySelector(".heart-glow");

gsap.set(lines, {
    opacity: 0,
    y: 40
});

gsap.set(birthdayTitle, {
    opacity: 0,
    scale: 0.8
});

gsap.set(signature, {
    opacity: 0,
    y: 20
});

const tl = gsap.timeline();

lines.forEach((line) => {

    tl.to(line, {

        opacity: 1,

        y: 0,

        duration: 1,

        ease: "power2.out"

    });

});

// Birthday title

tl.to(birthdayTitle, {

    opacity: 1,

    scale: 1,

    duration: 1.5,

    ease: "back.out(1.7)"

});

// Signature

tl.to(signature, {

    opacity: 1,

    y: 0,

    duration: 1

});

// ===============================
// Glowing Heart
// ===============================

gsap.to(heart, {

    scale: 1.12,

    opacity: 0.18,

    repeat: -1,

    yoyo: true,

    duration: 2

});

// ===============================
// Title Glow
// ===============================

gsap.to(birthdayTitle, {

    textShadow:
        "0 0 25px rgba(255,209,102,.9), 0 0 60px rgba(255,209,102,.6)",

    repeat: -1,

    yoyo: true,

    duration: 2

});

// ===============================
// Confetti
// ===============================

const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");

function resize() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resize();

window.addEventListener("resize", resize);

const confetti = [];

const colors = [

    "#FFD166",
    "#EF476F",
    "#06D6A0",
    "#FFFFFF"

];

for (let i = 0; i < 180; i++) {

    confetti.push({

        x: Math.random() * canvas.width,

        y: Math.random() * canvas.height - canvas.height,

        w: 6,

        h: 14,

        speed: 2 + Math.random() * 3,

        color: colors[Math.floor(Math.random() * colors.length)]

    });

}

function animateConfetti() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach(c => {

        ctx.fillStyle = c.color;

        ctx.fillRect(c.x, c.y, c.w, c.h);

        c.y += c.speed;

        if (c.y > canvas.height) {

            c.y = -20;
            c.x = Math.random() * canvas.width;

        }

    });

    requestAnimationFrame(animateConfetti);

}

animateConfetti();