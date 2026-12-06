// Grabbing the main interactive elements once keeps the code easier to follow.
const buttonZone = document.getElementById("buttonZone");
const proposalCopy = document.getElementById("proposalCopy");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const helperText = document.getElementById("helperText");
const teddyFigure = document.getElementById("teddyFigure");
const teddyReaction = document.getElementById("teddyReaction");
const celebrationScreen = document.getElementById("celebrationScreen");
const confettiLayer = document.getElementById("confettiLayer");
const heartBurst = document.getElementById("heartBurst");
const restartBtn = document.getElementById("restartBtn");
const floatingHearts = document.querySelector(".floating-hearts");
const romanticParticles = document.querySelector(".romantic-particles");

const noMessages = [
    "Are you sure?",
    "Think again!",
    "Please say yes!",
    "Don't break my heart!",
    "Last chance!"
];

const teddyMoods = [
    {
        name: "teddy--pleading",
        line: "He held the bouquet closer and asked again with the sweetest little face."
    },
    {
        name: "teddy--hopeful",
        line: "He stepped closer to her and tried his cutest, most hopeful smile."
    },
    {
        name: "teddy--worried",
        line: "Now he looks nervous, but he still cannot stop asking her with love."
    },
    {
        name: "teddy--sad",
        line: "His heart looks heavy now, but he is still waiting for her answer."
    },
    {
        name: "teddy--crying",
        line: "He is almost in tears now... he really wants her yes."
    }
];

let noAttempts = 0;
let yesScale = 1;
let noScale = 1;
let introTimers = [];

createFloatingHearts();
createRomanticParticles();
startIntroSequence();

// The No button only reacts after a real click now.
noBtn.addEventListener("click", dodgeNoButton);
yesBtn.addEventListener("click", celebrateLove);
restartBtn.addEventListener("click", resetExperience);
window.addEventListener("resize", resetButtonLayout);

function dodgeNoButton() {
    noAttempts += 1;

    const zoneRect = buttonZone.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();

    // Make the No button harder to choose each time.
    noScale = Math.max(0.45, noScale - 0.11);
    noBtn.style.transform = `scale(${noScale})`;

    // Make the Yes button more tempting after every failed No attempt.
    yesScale = Math.min(1.85, yesScale + 0.12);
    yesBtn.style.transform = `scale(${yesScale})`;
    yesBtn.classList.add("is-glowing");

    const maxLeft = Math.max(16, zoneRect.width - noRect.width - 16);
    const maxTop = Math.max(16, zoneRect.height - noRect.height - 16);
    const randomLeft = Math.random() * maxLeft;
    const randomTop = Math.random() * maxTop;

    noBtn.style.left = `${randomLeft}px`;
    noBtn.style.top = `${randomTop}px`;

    if (noAttempts > 0) {
        const messageIndex = Math.min(noAttempts - 1, noMessages.length - 1);
        noBtn.textContent = noMessages[messageIndex];
    }

    updateTeddyMood();

    // After several attempts, the page gently makes the Yes button the clear choice.
    if (noAttempts >= 5) {
        noBtn.style.opacity = "0.72";
        helperText.textContent = "Your heart already knows where it wants to go...";
    }

    if (noAttempts >= 7) {
        noBtn.style.opacity = "0.35";
        noBtn.style.filter = "blur(0.2px)";
        helperText.textContent = "That tiny No is running out of confidence.";
    }

    if (noAttempts >= 9) {
        noBtn.style.opacity = "0.12";
        noBtn.style.pointerEvents = "none";
        helperText.textContent = "Only the Yes button looks brave enough now.";
    }
}

function celebrateLove() {
    setTeddyMood("teddy--celebrate", "She said yes, and now they are wearing rings and sharing the sweetest kiss.");
    triggerFigureReaction();
    document.getElementById("mainQuestion").textContent = "I love you, forever mine.";
    yesBtn.classList.remove("is-glowing");
    noBtn.style.display = "none";
    celebrationScreen.classList.remove("hidden");
    helperText.textContent = "This love story just became official.";
    launchConfetti();
    launchHeartBurst();
}

function launchConfetti() {
    confettiLayer.innerHTML = "";

    const colors = ["#ffe4ec", "#ff9abb", "#ffffff", "#ffd166", "#ff5f9d"];

    for (let index = 0; index < 120; index += 1) {
        const piece = document.createElement("span");
        piece.className = "confetti";
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.animationDuration = `${3 + Math.random() * 2.5}s`;
        piece.style.animationDelay = `${Math.random() * 0.6}s`;
        piece.style.background = colors[index % colors.length];
        piece.style.opacity = `${0.75 + Math.random() * 0.25}`;
        confettiLayer.appendChild(piece);
    }
}

function launchHeartBurst() {
    heartBurst.innerHTML = "";

    for (let index = 0; index < 24; index += 1) {
        const heart = document.createElement("span");
        const angle = (Math.PI * 2 * index) / 24;
        const distance = 90 + Math.random() * 160;

        heart.className = "burst-heart";
        heart.innerHTML = Math.random() > 0.35 ? "&#10084;" : "&#128150;";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
        heart.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
        heart.style.animationDelay = `${Math.random() * 0.2}s`;
        heartBurst.appendChild(heart);
    }
}

function resetExperience() {
    clearIntroTimers();
    noAttempts = 0;
    yesScale = 1;
    noScale = 1;

    celebrationScreen.classList.add("hidden");
    confettiLayer.innerHTML = "";
    heartBurst.innerHTML = "";

    yesBtn.style.transform = "scale(1)";
    noBtn.style.transform = "scale(1)";
    yesBtn.classList.remove("is-glowing");

    noBtn.textContent = "No";
    noBtn.style.display = "";
    noBtn.style.opacity = "1";
    noBtn.style.pointerEvents = "auto";
    noBtn.style.filter = "none";
    document.getElementById("mainQuestion").textContent = "Will you be my girlfriend?";
    teddyReaction.textContent = "From the left he came with a red rose bouquet, and from the right she walked in with a shy smile.";
    proposalCopy.classList.add("is-hidden");
    yesBtn.disabled = true;
    noBtn.disabled = true;

    resetButtonLayout();
    setTeddyMood("", "");

    helperText.textContent = "He is waiting softly for your answer.";
    teddyFigure.classList.remove("scene-ready", "scene-asking");
    teddyFigure.classList.add("scene-intro");
    startIntroSequence();
}

function createFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement("span");
        heart.className = "heart";
        heart.innerHTML = Math.random() > 0.5 ? "&#10084;" : "&#9825;";
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.bottom = "-40px";
        heart.style.fontSize = `${18 + Math.random() * 28}px`;
        heart.style.animationDuration = `${6 + Math.random() * 5}s`;
        floatingHearts.appendChild(heart);

        setTimeout(() => heart.remove(), 11000);
    }, 380);
}

function createRomanticParticles() {
    setInterval(() => {
        const particle = document.createElement("span");
        particle.className = "particle";
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.bottom = "-20px";
        particle.style.width = `${5 + Math.random() * 10}px`;
        particle.style.height = particle.style.width;
        particle.style.animationDuration = `${7 + Math.random() * 4}s`;
        romanticParticles.appendChild(particle);

        setTimeout(() => particle.remove(), 12000);
    }, 260);
}

function resetButtonLayout() {
    if (window.innerWidth <= 640) {
        noBtn.style.left = "56%";
        noBtn.style.top = "130px";
        yesBtn.style.left = "10%";
        yesBtn.style.top = "42px";
    } else {
        noBtn.style.left = "58%";
        noBtn.style.top = "58px";
        yesBtn.style.left = "24%";
        yesBtn.style.top = "58px";
    }
}

function updateTeddyMood() {
    const moodIndex = Math.min(noAttempts - 1, teddyMoods.length - 1);
    const mood = teddyMoods[moodIndex];

    setTeddyMood(mood.name, mood.line);
    triggerFigureReaction();
}

function setTeddyMood(moodClass, reactionLine) {
    teddyFigure.classList.remove(
        "teddy--pleading",
        "teddy--hopeful",
        "teddy--worried",
        "teddy--sad",
        "teddy--crying",
        "teddy--celebrate"
    );

    if (moodClass) {
        teddyFigure.classList.add(moodClass);
    }

    if (reactionLine) {
        teddyReaction.textContent = reactionLine;
    }
}

function triggerFigureReaction() {
    teddyFigure.classList.remove("teddy--react");
    void teddyFigure.offsetWidth;
    teddyFigure.classList.add("teddy--react");
}

function startIntroSequence() {
    clearIntroTimers();
    proposalCopy.classList.add("is-hidden");
    yesBtn.disabled = true;
    noBtn.disabled = true;
    teddyFigure.classList.remove(
        "scene-ready",
        "scene-asking",
        "teddy--pleading",
        "teddy--hopeful",
        "teddy--worried",
        "teddy--sad",
        "teddy--crying",
        "teddy--celebrate",
        "teddy--react"
    );
    teddyFigure.classList.add("scene-intro");

    introTimers.push(setTimeout(() => {
        teddyFigure.classList.remove("scene-intro");
        teddyFigure.classList.add("scene-ready");
        teddyReaction.textContent = "He walked in from the left with his red rose bouquet while she came from the right to meet him in the middle.";
    }, 500));

    introTimers.push(setTimeout(() => {
        proposalCopy.classList.remove("is-hidden");
    }, 1800));

    introTimers.push(setTimeout(() => {
        teddyFigure.classList.add("scene-asking");
        teddyReaction.textContent = "Now he is standing close, offering the red rose bouquet and softly proposing to her with all his heart.";
        helperText.textContent = "He is waiting softly for your answer.";
        yesBtn.disabled = false;
        noBtn.disabled = false;
    }, 2600));
}

function clearIntroTimers() {
    for (const timer of introTimers) {
        clearTimeout(timer);
    }

    introTimers = [];
}
