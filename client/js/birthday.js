document.addEventListener("DOMContentLoaded", () => {

    const title = document.getElementById("birthdayTitle");
    const storyLines = document.querySelectorAll(".story-line");
    const continueBtn = document.getElementById("continueBtn");

    // Hide Continue button initially
    gsap.set(continueBtn, {
        opacity: 0,
        y: 30
    });

    // Animate title
    gsap.from(title, {
        y: 80,
        opacity: 0,
        duration: 2,
        ease: "power3.out"
    });

    // Gentle glowing title
    gsap.to(title, {
        textShadow: "0 0 30px rgba(255,255,255,.7)",
        repeat: -1,
        yoyo: true,
        duration: 2
    });

    // Narrate each sentence one by one
    storyLines.forEach((line, index) => {

        gsap.to(line, {
            opacity: 1,
            y: 0,
            duration: 1.5,
            delay: 2 + (index * 2),
            ease: "power2.out"
        });

    });

    // Show Continue button
    gsap.to(continueBtn, {

        opacity: 1,
        y: 0,
        duration: 1.5,
        delay: 2 + (storyLines.length * 2),
        ease: "power3.out"

    });

    // Continue Button
    continueBtn.addEventListener("click", () => {

        const tl = gsap.timeline();

        tl.to("#storyContainer", {
            opacity: 0,
            y: -40,
            duration: 1
        });

        tl.to("#birthdayTitle", {
            opacity: 0,
            y: -30,
            duration: 0.8
        }, "-=0.6");

        tl.to("#continueBtn", {
            opacity: 0,
            scale: 0.9,
            duration: 0.6
        }, "-=0.5");

        tl.to("#stars", {
            opacity: 0,
            duration: 1
        }, "-=0.6");

        tl.to("body", {
            backgroundColor: "#000000",
            duration: 1
        }, "-=1");

        tl.call(() => {

            window.location.href = "letter.html";

        });

    });

});