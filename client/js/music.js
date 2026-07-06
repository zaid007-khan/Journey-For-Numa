// =========================================
// Global Background Music
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const MUSIC_PATH = "assets/audio/birthday.mp3";

    let music = document.getElementById("globalMusic");

    if (!music) {

        music = document.createElement("audio");

        music.id = "globalMusic";

        music.src = MUSIC_PATH;

        music.loop = true;

        music.volume = 0.35;

        document.body.appendChild(music);

    }

    const savedTime = localStorage.getItem("birthdayMusicTime");

    if (savedTime) {

        music.currentTime = parseFloat(savedTime);

    }

    document.addEventListener("click", () => {

        music.play().catch(() => {});

    }, { once: true });

    setInterval(() => {

        localStorage.setItem("birthdayMusicTime", music.currentTime);

    }, 1000);

    window.addEventListener("beforeunload", () => {

        localStorage.setItem("birthdayMusicTime", music.currentTime);

    });

});