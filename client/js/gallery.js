// ================================
// Create Background Stars
// ================================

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

// ================================
// Intro Animation
// ================================

const tl = gsap.timeline();

tl.from(".gallery-title", {
    opacity: 0,
    y: -60,
    duration: 1.2,
    ease: "power3.out"
})

.from(".gallery-subtitle", {
    opacity: 0,
    y: 30,
    duration: 1
}, "-=0.5")

.from(".photo-card", {
    opacity: 0,
    y: 80,
    scale: 0.85,
    stagger: 0.15,
    duration: 0.8,
    ease: "power3.out"
}, "-=0.3")

.from("#nextBtn", {
    opacity: 0,
    y: 40,
    duration: 1
}, "-=0.2");

// ================================
// Hover Animation
// ================================

document.querySelectorAll(".photo-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        gsap.to(card, {
            scale: 1.05,
            duration: 0.25
        });

    });

    card.addEventListener("mouseleave", () => {

        gsap.to(card, {
            scale: 1,
            duration: 0.25
        });

    });

});

// ================================
// Continue Button
// ================================

document.getElementById("nextBtn").addEventListener("click", () => {

    const tl = gsap.timeline();

    tl.to(".gallery-container", {

        opacity: 0,
        y: -50,
        duration: 1

    });

    tl.to("body", {

        backgroundColor: "#000",
        duration: 0.8

    }, "-=0.6");

    tl.call(() => {

        window.location.href = "letter.html";

    });

});