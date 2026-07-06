const stars = document.getElementById("stars");
const unlockBtn = document.getElementById("unlockBtn");
const birthdayCode = document.getElementById("birthdayCode");
const message = document.getElementById("message");

// =======================
// Create Stars
// =======================
for (let i = 0; i < 250; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 5 + "s";
    star.style.animationDuration = (2 + Math.random() * 4) + "s";

    stars.appendChild(star);
}

// =======================
// Intro Animation
// =======================
gsap.from(".container", {
    opacity: 0,
    duration: 1.5
});

// =======================
// Unlock Button
// =======================
unlockBtn.addEventListener("click", async () => {

    const code = birthdayCode.value.trim().toUpperCase();

    if (code !== "NUMA1610") {

        message.style.color = "#ff6b6b";
        message.innerHTML = "❌ That's not the right secret.";

        gsap.fromTo(message,
            { x: -8 },
            {
                x: 8,
                repeat: 5,
                yoyo: true,
                duration: 0.05
            });

        return;
    }

    // Current Date
    const today = new Date();

    // Birthday (Month is 0-based)
    const birthday = new Date(today.getFullYear(), 9, 16); // 16 October

    // Before Birthday
    if (today < birthday) {

        const daysLeft = Math.ceil(
            (birthday - today) / (1000 * 60 * 60 * 24)
        );

        message.style.color = "#FFD166";

        message.innerHTML = `
            ❤️ Welcome, Numa...<br><br>
            You've discovered the secret.<br>
            But this journey opens only on your birthday.<br><br>
            🎂 Only <b>${daysLeft}</b> day(s) left.<br>
            See you on <b>16 October ❤️</b>
        `;

        gsap.fromTo(message,
            {
                opacity: 0,
                y: 20
            },
            {
                opacity: 1,
                y: 0,
                duration: 1
            });

        return;
    }

    // Birthday or After
    message.style.color = "#7CFC98";

    message.innerHTML = `
        ❤️ Welcome, Numa...<br><br>
        Today is finally here.<br>
        Your journey begins now...
    `;

    gsap.fromTo(message,
        {
            opacity: 0,
            y: 20
        },
        {
            opacity: 1,
            y: 0,
            duration: 1
        });

    setTimeout(() => {

        gsap.to(".container", {

            opacity: 0,

            duration: 1,

            onComplete() {

                window.location.href = "birthday.html";

            }

        });

    }, 3000);

});