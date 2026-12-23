
/* ---------- Typing Role Animation ---------- */

const roles = [
    "IT Student",
    "Technology Enthusiast",
    "IT & Data Enthusiast",
    "Creative Developer"
];

const typingElement = document.getElementById("typing");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {
        typingElement.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeRole, 1200);
            return;
        }
    } else {
        typingElement.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeRole, deleting ? 60 : 100);
}

typeRole();


/* ---------- Virtual Girl Assistant ---------- */

const girl = document.getElementById("virtual-girl");
const intro = document.getElementById("character-intro");
const girlStage = document.getElementById("girl-stage");

const messages = [
    "Hello! Welcome to Hema's portfolio! 👋",
    "Would you like to know about her skills? 💻",
    "She loves learning new technologies!",
    "Take a look at her creative projects! 🚀",
    "Want to connect with Hema? Visit the contact section! 💜"
];

let messageIndex = 0;
let typingTimer;
let autoTimer;

function showMessage(message) {
    if (!intro) return;

    clearInterval(typingTimer);
    intro.textContent = "";

    let i = 0;

    typingTimer = setInterval(() => {
        intro.textContent += message.charAt(i);
        i++;

        if (i >= message.length) {
            clearInterval(typingTimer);
        }
    }, 35);
}

function automaticIntroduction() {
    showMessage(messages[messageIndex]);

    messageIndex = (messageIndex + 1) % messages.length;

    autoTimer = setTimeout(automaticIntroduction, 5000);
}


/* ---------- Girl Waving Animation ---------- */

function makeGirlWave() {
    if (!girlStage) return;

    girlStage.classList.remove("wave");

    void girlStage.offsetWidth;

    girlStage.classList.add("wave");
}


/* ---------- Click on Girl ---------- */

function interactWithGirl() {
    clearTimeout(autoTimer);

    makeGirlWave();

    showMessage(messages[messageIndex]);

    messageIndex = (messageIndex + 1) % messages.length;

    autoTimer = setTimeout(automaticIntroduction, 8000);
}

if (girl && intro) {

    girl.addEventListener("click", interactWithGirl);

    girl.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            interactWithGirl();
        }
    });

    automaticIntroduction();
}


/* ---------- Navigation Responses ---------- */

const navigationMessages = {
    "#about": "Let me tell you a little about Hema! 😊",
    "#skills": "Here are the technologies Hema is learning! 💻",
    "#projects": "Let's explore the projects Hema has created! 🚀",
    "#contact": "Want to connect with Hema? Let's go! 💜"
};

const navigationLinks = document.querySelectorAll("nav a");

navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

        const target = link.getAttribute("href");
        const message = navigationMessages[target];

        if (message) {
            clearTimeout(autoTimer);

            showMessage(message);

            autoTimer = setTimeout(
                automaticIntroduction,
                8000
            );
        }

    });

});


/* ---------- Project Card Reactions ---------- */

function respondToProject(card) {
    const heading = card.querySelector("h3");

    if (!heading) return;

    const projectName = heading.textContent.trim();

    const projectMessages = {
        "Kubernetes Security Platform":
            "This project explores Kubernetes security and compliance! 🔐",

        "QueueLess - Smart Queue Management":
            "QueueLess helps manage queues and waiting times! 🎟️",

        "QR-Based Vehicle Owner Contact":
            "This project uses QR codes to help people contact vehicle owners! 📱",

        "Pet Care Management System":
            "This project helps organize pet information and care services! 🐾"
    };

    const message = projectMessages[projectName];

    if (message) {
        clearTimeout(autoTimer);

        showMessage(message);

        autoTimer = setTimeout(
            automaticIntroduction,
            8000
        );
    }
}

document.querySelectorAll(".project").forEach((card) => {

    card.addEventListener("mouseenter", () => {
        respondToProject(card);
    });

    card.addEventListener("click", () => {
        respondToProject(card);
    });

});


/* ---------- Natural Random Eye Blinking ---------- */

function performBlink() {
    if (!girlStage) return;

    girlStage.classList.remove("blink");

    void girlStage.offsetWidth;

    girlStage.classList.add("blink");
}

function scheduleNextBlink() {

    // Random interval between 2.5 and 6 seconds
    const nextBlink = 2500 + Math.random() * 3500;

    setTimeout(() => {

        performBlink();

        // 25% chance of a second blink
        if (Math.random() < 0.25) {

            setTimeout(() => {
                performBlink();
            }, 350);

        }

        scheduleNextBlink();

    }, nextBlink);
}

if (girlStage) {
    scheduleNextBlink();
}
