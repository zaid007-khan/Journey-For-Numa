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
// Card Animation
// ===============================

gsap.from(".reasons-card", {

    opacity: 0,
    scale: 0.9,
    duration: 1.2,
    ease: "power3.out"

});

// ===============================
// Animate Reasons One by One
// ===============================

const reasons = document.querySelectorAll(".reason");

const tl = gsap.timeline({
    delay: 1
});

reasons.forEach((reason) => {

    tl.fromTo(reason,

        {
            opacity: 0,
            y: 20
        },

        {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out"
        }

    );

});

// ===============================
// Show Continue Button
// ===============================

tl.to("#continueBtn", {

    opacity: 1,
    duration: 0.6

});

// ===============================
// Continue Button
// ===============================

document.getElementById("continueBtn").addEventListener("click", () => {

    gsap.to(".reasons-card", {

        opacity: 0,
        scale: 0.9,
        duration: 0.8,

        onComplete: () => {

            window.location.href = "cake.html";

        }

    });

});