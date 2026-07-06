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
// Intro Animation
// ===============================

gsap.from(".cake-card", {
    opacity: 0,
    scale: 0.8,
    duration: 1.2,
    ease: "power3.out"
});

const blowBtn = document.getElementById("blowBtn");
const continueBtn = document.getElementById("continueBtn");
const cakeEmoji = document.getElementById("cakeEmoji");
const cakeMessage = document.getElementById("cakeMessage");

// Hide Continue Button
continueBtn.style.display = "none";
continueBtn.style.opacity = "0";

// ===============================
// Blow Candles
// ===============================

blowBtn.addEventListener("click", () => {

    gsap.to(cakeEmoji, {
        scale: 1.3,
        duration: 0.3,
        yoyo: true,
        repeat: 1
    });

    cakeEmoji.textContent = "🎂✨";

    cakeMessage.textContent =
        "Your wish has been sent to the stars. May every dream come true. ❤️";

    blowBtn.style.display = "none";

    continueBtn.style.display = "block";

    gsap.to(continueBtn, {
        opacity: 1,
        y: 0,
        duration: 0.8
    });

});

// ===============================
// Continue
// ===============================

continueBtn.addEventListener("click", () => {

    gsap.to(".cake-card", {
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        onComplete: () => {
            window.location.href = "final.html";
        }
    });

});