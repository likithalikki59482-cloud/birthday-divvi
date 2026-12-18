/* ==============================
   APOLOGY HEART GIFT
============================== */

function showHeart() {

    document.getElementById("sorryButton").hidden = true;

    const heartGift = document.getElementById("heartGift");

    heartGift.hidden = false;

    heartGift.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* ==============================
   QUESTIONS FUNCTIONALITY
============================== */

function checkAnswer(button, questionNumber, isCorrect) {

    const currentQuestion = document.getElementById(
        "question" + questionNumber
    );

    const message = document.getElementById(
        "message" + questionNumber
    );

    const options = currentQuestion.querySelectorAll(".options button");

    options.forEach(option => {
        option.classList.remove("selected");
    });

    button.classList.add("selected");


    // If another answer is selected

    if (!isCorrect) {

        if (questionNumber === 1) {

            message.textContent =
                "Please choose Already Forgiven 🥺❤️";

        } else if (questionNumber === 2) {

            message.textContent =
                "Please choose Everything 🙈❤️";

        }

        message.style.color = "#d85d88";

        return;

    }


    // Prevent multiple clicks during the transition

    options.forEach(option => {
        option.disabled = true;
    });


    // Correct answer message

    if (questionNumber === 1) {

        message.textContent = "Thank you so much! ❤️";

    } else if (questionNumber === 2) {

        message.textContent = "That's my favourite answer! 🥰";

    } else {

        message.textContent = "Let's revisit our memories! ❤️";

    }


    // Automatically move to next question

    setTimeout(() => {

        if (questionNumber < 3) {

            currentQuestion.hidden = true;

            document.getElementById(
                "question" + (questionNumber + 1)
            ).hidden = false;

        } else {

            window.location.href = "memories.html";

        }

    }, 1200);

}

/* ==============================
   MEMORIES PAGE
============================== */

// Add your photos and personalized quotes here

const memories = [

    {
        image: "L D 1 .jpeg",
        quote: "Some moments may be small, but the memories they create last forever."
    },

    {
        image: "L D 2 .jpeg",
        quote: "A beautiful friendship is made of laughter, happiness and unforgettable moments,Thanks for showing up when i need you the most ."
    },

    {
        image: "D 1.jpeg",
        quote: "Every picture tells a story that words can never completely explain your beauty."
    },

    {
        image: "D 2.jpeg",
        quote: "You are always beautiful—not just for your looks,but for the kindness in your heart.I'm grateful to have a friend like you, ❤️DIVVI❤️"
    }

];

let currentMemory = 0;


// Display the current photo and quote

function showMemory() {

    const image = document.getElementById("memoryImage");
    const quote = document.getElementById("memoryQuote");
    const counter = document.getElementById("photoCounter");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    if (!image) return;

    image.src = memories[currentMemory].image;

    quote.textContent = memories[currentMemory].quote;

    counter.textContent =
        `${currentMemory + 1} / ${memories.length}`;


    // Photo transition animation

    image.classList.remove("fade-animation");
    quote.classList.remove("fade-animation");

    void image.offsetWidth;

    image.classList.add("fade-animation");
    quote.classList.add("fade-animation");


    // Disable Previous button on first photo

    prevBtn.disabled = currentMemory === 0;


    // Change the final Next button

    if (currentMemory === memories.length - 1) {

        nextBtn.textContent = "Birthday Wishes ❤️";

    } else {

        nextBtn.textContent = "Next →";

    }
}


// Display next photo

function nextMemory() {

    if (currentMemory < memories.length - 1) {

        currentMemory++;

        showMemory();

    } else {

        window.location.href = "wishes.html";

    }
}


// Display previous photo

function previousMemory() {

    if (currentMemory > 0) {

        currentMemory--;

        showMemory();

    }
}


/* ==============================
   BIRTHDAY CONFETTI ANIMATION
============================== */

function createConfetti() {

    const confettiContainer = document.getElementById("confetti");

    if (!confettiContainer) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const colors = [
        "#ff4081",
        "#ff80ab",
        "#ffd700",
        "#f48fb1",
        "#ba68c8",
        "#81d4fa",
        "#ffab91"
    ];

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti-piece");

        confetti.style.left = Math.random() * 100 + "%";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        confetti.style.animationDelay =
            Math.random() * 2 + "s";

        confetti.style.width =
            (5 + Math.random() * 8) + "px";

        confettiContainer.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 10000);

    }
}


/* ==============================
   INITIALIZE WEBSITE
============================== */

document.addEventListener("DOMContentLoaded", function () {

    // Initialize the photo slideshow

    if (document.getElementById("memoryImage")) {

        showMemory();

    }

    // Start confetti on the birthday page

    if (document.getElementById("confetti")) {

        createConfetti();

    }

});