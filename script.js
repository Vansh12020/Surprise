
/* =====================================
   BESTIE WEBSITE - CUSTOM SETTINGS
===================================== */

// CHANGE THIS to the date you plan to meet again.
// Format: YYYY-MM-DDTHH:MM:SS
const reunionDate = new Date("2027-02-14T11:11:11");


/* =====================================
   WELCOME SURPRISE
===================================== */

function openSurprise() {
  document.getElementById("home").scrollIntoView({
    behavior: "smooth"
  });

  for (let i = 0; i < 25; i++) {
    setTimeout(createHeart, i * 90);
  }

  setTimeout(() => {
    alert("Surpriseee! 💗 This little world is all yours!");
  }, 500);
}


/* =====================================
   FLOATING HEART ANIMATION
===================================== */

function createHeart() {
  const container = document.getElementById("hearts-container");
  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.textContent = ["💗", "💕", "♡", "🌸", "✨"][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (14 + Math.random() * 20) + "px";
  heart.style.animationDuration = (4 + Math.random() * 3) + "s";

  container.appendChild(heart);

  setTimeout(() => heart.remove(), 7500);
}

// Gentle background hearts
setInterval(createHeart, 1400);


/* =====================================
   COUNTDOWN TIMER
===================================== */

function updateCountdown() {
  const now = new Date();
  const difference = reunionDate.getTime() - now.getTime();

  if (Number.isNaN(reunionDate.getTime())) {
    document.getElementById("countdown-message").textContent =
      "Please set your reunion date in script.js ♡";
    return;
  }

  if (difference <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    document.getElementById("countdown-message").textContent =
      "IT'S REUNION TIME!! GO GET THAT HUG! 🥹💗";

    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);



/* =====================================
   PERSONAL VOICE MESSAGE PLAYER
===================================== */

const music = document.getElementById("music");
const playButton = document.getElementById("play-button");
const progress = document.getElementById("progress");

const musicStatus = document.getElementById("music-status");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");


// PLAY / PAUSE FUNCTION
function toggleMusic() {

    if (music.paused) {

        music.play()
            .then(() => {
                playButton.textContent = "⏸";
                musicStatus.textContent =
                    "Playing just for you ♡";
            })
            .catch(error => {
                musicStatus.textContent =
                    "Couldn't play audio. Check your file.";

                console.error("Audio error:", error);
            });

    } else {

        music.pause();

        playButton.textContent = "▶";
        musicStatus.textContent = "Paused ♡";

    }

}


// NEXT BUTTON
// Restarts the voice message
function nextSong() {

    music.currentTime = 0;

    music.play()
        .then(() => {
            playButton.textContent = "⏸";
            musicStatus.textContent =
                "Playing just for you ♡";
        })
        .catch(error => {
            console.error("Audio error:", error);
        });

}


// PREVIOUS BUTTON
// Also restarts the voice message
function previousSong() {

    music.currentTime = 0;

    music.play()
        .then(() => {
            playButton.textContent = "⏸";
            musicStatus.textContent =
                "Playing just for you ♡";
        })
        .catch(error => {
            console.error("Audio error:", error);
        });

}


// CONVERT SECONDS INTO MINUTES:SECONDS
function formatTime(time) {

    if (!Number.isFinite(time)) {
        return "0:00";
    }

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return minutes + ":" +
        String(seconds).padStart(2, "0");

}


// LOAD AUDIO DURATION
music.addEventListener("loadedmetadata", () => {

    duration.textContent = formatTime(music.duration);

});


// UPDATE PROGRESS BAR AND CURRENT TIME
music.addEventListener("timeupdate", () => {

    currentTime.textContent =
        formatTime(music.currentTime);

    if (music.duration) {

        progress.value =
            (music.currentTime / music.duration) * 100;

    }

});


// SEEK AUDIO USING PROGRESS BAR
progress.addEventListener("input", () => {

    if (music.duration) {

        music.currentTime =
            (progress.value / 100) * music.duration;

    }

});


// UPDATE PLAY BUTTON WHEN AUDIO STARTS
music.addEventListener("play", () => {

    playButton.textContent = "⏸";

});


// UPDATE PLAY BUTTON WHEN AUDIO PAUSES
music.addEventListener("pause", () => {

    playButton.textContent = "▶";

});


// WHEN VOICE MESSAGE FINISHES
music.addEventListener("ended", () => {

    playButton.textContent = "▶";

    progress.value = 0;

    musicStatus.textContent =
        "Hope that made you smile ♡";

});


// AUDIO LOADING ERROR
music.addEventListener("error", () => {

    musicStatus.textContent =
        "Audio couldn't load. Check mysong.mp3";

});

/* =====================================
   SECRET MESSAGES
===================================== */

// PERSONALISE THESE MESSAGES!
const letters = {
  miss:
    "I know you're missing me right now, remember that I'm missing you too. Two months might feel long, but time will pass shortly aur phir hum milke wapis maze se ghumenge. Sending you the biggest hug! 🥹💗",

  sad:
    "Areyy meri dorami udaas hai. Itna mat socho aur sad rehne ki zarurat nhi h, koi bhi reason ho sad mat ho, tum mere liye important ho, agar tum hi sad rahogi toh phir mer khyal kaun rakhega😺.  And remember I'm always there for you. ❤️",

  happy:
    "WAITTT! You're happy? Kitni acchi lag rhi, nazar na lage🧿🧿 Keep smiling, keep laughing and never let anyone steal that beautiful smile. Bas aise hi khush raha karo acchi lagti ho😻 🌸",

  sleep:
    "Good night, Dorami💗💟🫂!  Sweet dreams! 🌙💕"
};

function showLetter(type) {
  document.getElementById("letter-text").textContent = letters[type];

  document.getElementById("letter-box").classList.add("show");

  document.getElementById("letter-box").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function closeLetter() {
  document.getElementById("letter-box").classList.remove("show");
}


/* =====================================
   FRIENDSHIP MINI GAME
===================================== */

// Change the questions to your real memories.
// Set the correct answer index: 0 = first button, 1 = second button.

const questions = [
  {
    question: "Who is the more dramatic one?",
    answers: ["Me 😂", "You 😭"],
    correct: 1
  },
  {
    question: "Who talks more?",
    answers: ["Me 🤭", "You 😌"],
    correct: 0
  },
  {
    question: "Who is more likely to laugh at something silly?",
    answers: ["Me 😂", "You 🤣"],
    correct: 1
  },
  {
    question: "Who is going to give the biggest hug when we meet?",
    answers: ["Me 🥹", "Both of us 💗"],
    correct: 1
  }
];

let questionIndex = 0;
let answered = false;

function displayQuestion() {
  const question = questions[questionIndex];

  document.getElementById("question").textContent =
    question.question;

  const buttons = document.querySelectorAll(".answer-buttons button");

  buttons[0].textContent = question.answers[0];
  buttons[1].textContent = question.answers[1];

  document.getElementById("game-result").textContent =
    "Choose your answer!";

  answered = false;
}

function answerGame(choice) {
  if (answered) return;

  answered = true;

  const correct = questions[questionIndex].correct;

  document.getElementById("game-result").textContent =
    choice === correct
      ? "YAYYY! You know us so well! 💗"
      : "HAHA! Nice try! 😂💕";
}

function nextQuestion() {
  questionIndex = (questionIndex + 1) % questions.length;
  displayQuestion();
}

displayQuestion();


/* =====================================
   VIRTUAL HUG
===================================== */

const hugMessages = [
  "A BIG BIG HUG FOR YOUUU! 🫂💗",
  "Imagine me squeezing you right now! 🥹",
  "Distance can't stop our friendship! 💕",
  "Sending 1000 virtual kisses and hugs! 🌸",
  "You deserve all the happiness in the world! 💗"
];

let hugIndex = 0;

function sendHug() {
  document.getElementById("hug-emoji").textContent = "🫂";

  document.getElementById("hug-message").textContent =
    hugMessages[hugIndex];

  hugIndex = (hugIndex + 1) % hugMessages.length;

  for (let i = 0; i < 12; i++) {
    setTimeout(createHeart, i * 100);
  }
}

music.addEventListener("error", () => {
    console.log("Audio failed to load!");
    console.log("Error code:", music.error?.code);
    console.log("Audio source:", music.currentSrc);
});

music.addEventListener("canplay", () => {
    console.log("Audio is ready to play!");
});