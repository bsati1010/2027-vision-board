

const categories = [
    {
        folder: "hiking",
        title: "Adventure",
        rotation: -4,
        affirmations: [
            "I welcome new adventures with an open heart.",
            "Life exists beyond my comfort zone.",
            "I make time to explore the beauty around me."
        ]
    },
    {
        folder: "career",
        title: "Career",
        rotation: 2,
        affirmations: [
            "I belong in the rooms I dream of entering.",
            "I am capable of achieving my career goals.",
            "My hard work is opening new doors for me."
        ]
    },
    {
        folder: "academics",
        title: "Academics",
        rotation: 4,
        affirmations: [
            "I am capable of getting the grades I work for.",
            "Future me will thank me for not giving up.",
            "I can do hard things, one assignment at a time."
        ]
    },
    {
        folder: "friends",
        title: "Friendship",
        rotation: -3,
        affirmations: [
            "I attract genuine and meaningful friendships.",
            "I make time for the people I love.",
            "My life is filled with laughter and connection."
        ]
    },
    {
        folder: "faith",
        title: "Faith",
        rotation: 3,
        affirmations: [
            "I trust God's timing.",
            "God did not bring me this far to leave me halfway.",
            "Focus on your actions, not the fruits of your actions. — Inspired by the Bhagavad Gita, 2.47"
        ]
    },
    {
        folder: "family",
        title: "Family",
        rotation: -4,
        affirmations: [
            "No matter how far I go, I always have a home to return to.",
            "May my family always be happy, healthy and together.",
            "I will make the most of every moment I have with them."
        ]
    },
    {
        folder: "fitness",
        title: "Health & Fitness",
        rotation: -2,
        affirmations: [
            "I am getting stronger, little by little.",
            "Showing up for myself is enough.",
            "I don't need to be perfect. I just need to be consistent."
        ]
    },
    {
        folder: "selfcare",
        title: "Self-care",
        rotation: 4,
        affirmations: [
            "I deserve rest without guilt.",
            "Taking care of myself is a priority.",
            "I am allowed to slow down and enjoy life."
        ]
    }
];

const board = document.getElementById("visionBoard");

// CREATE THE EIGHT VISION CARDS

categories.forEach(category => {

    const pictures = imageLibrary[category.folder] || [];

    if (pictures.length === 0) return;

    let photoIndex = 0;
    let affirmationIndex = 0;
    let slideshow = null;

    const card = document.createElement("article");

    card.className = "vision-card";
    card.style.gridArea = category.folder;

    card.style.setProperty(
        "--rotation",
        category.rotation + "deg"
    );

    card.innerHTML = `
        <button class="photo-frame"
                aria-label="Next ${category.title} photo">
            <img class="vision-photo"
                 alt="${category.title} inspiration">
        </button>

        <h2>${category.title}</h2>

        <p class="photo-hint">
            ${pictures.length > 1
                ? "Hover or tap to explore"
                : "A little piece of my vision"}
        </p>

        <button class="affirmation-button">
            ✧ Reveal affirmation
        </button>

        <p class="affirmation-text"
           aria-live="polite"></p>
    `;

    const photo = card.querySelector(".vision-photo");

    const photoFrame = card.querySelector(".photo-frame");

    function showPhoto() {
        photo.src = `images/${category.folder}/${
            encodeURIComponent(pictures[photoIndex])
        }`;
    }

    function nextPhoto() {
        photoIndex = (photoIndex + 1) % pictures.length;
        showPhoto();
    }

    showPhoto();

    // Hover slideshow

    photoFrame.addEventListener("mouseenter", () => {

        if (pictures.length > 1 && slideshow === null) {

            nextPhoto();

            slideshow = setInterval(nextPhoto, 2000);
        }
    });

    photoFrame.addEventListener("mouseleave", () => {

        clearInterval(slideshow);
        slideshow = null;
    });

    // Click or tap to change pictures

    photoFrame.addEventListener("click", nextPhoto);

    // Affirmation button

    const affirmationButton = card.querySelector(
        ".affirmation-button"
    );

    const affirmationText = card.querySelector(
        ".affirmation-text"
    );

    affirmationButton.addEventListener("click", () => {

        affirmationText.textContent =
            "“" + category.affirmations[affirmationIndex] + "”";

        affirmationIndex =
            (affirmationIndex + 1) %
            category.affirmations.length;

        affirmationButton.textContent =
            "✧ Another reminder";
    });

    board.appendChild(card);
});


// CENTRAL MONTHLY CALENDAR

const months = [
    "January", "February", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December"
];
    
const monthlyIntentions = [
    "Celebrate my brother’s wedding, reunite with family after so long, and make memories to carry into the new year.",

    "Back to Bloomington, Galentine’s with my girls, getting stronger at the gym, and bringing new projects to life.",

    "More books, better routines, a little extra self-care, and manifesting that internship offer.",

    "Back on the hiking trails with friends, making memories together, and celebrating another year of my parents’ love.",

    "Celebrate my parents’ birthdays, finish the semester with grades I’m proud of, and find time for nature and myself.",

    "Manifesting a summer internship in Chicago, staying focused, building projects, and stepping into my corporate era.",

    "Grow as a data professional, learn from the people around me, and turn new colleagues into meaningful connections.",

    "A little prayer for a new semester, fresh beginnings, new classes, and celebrating my baby brother’s birthday.",

    "Hiking, camping, picnics, and spontaneous plans with friends — making the most of the new semester.",

    "Here’s to 22, celebrating life, making unforgettable memories, and enjoying every little moment.",

    "Time to lock in again, enjoy the fall weather, get lost in more books, and finish my assignments strong.",

    "Celebrate Christmas, fly back to Dubai, reunite with family, and end the year surrounded by love."
];

let currentMonthIndex = 0;

function updateCalendar() {

    document.getElementById("monthImage").src =
        `images/months/${currentMonthIndex + 1}.png?v=2`;

    document.getElementById("monthImage").alt =
        months[currentMonthIndex] + " vision collage";

    document.getElementById("monthName").textContent =
        months[currentMonthIndex] + " 2027";

    document.getElementById("monthCounter").textContent =
        String(currentMonthIndex + 1).padStart(2, "0")
        + " / 12";

    document.getElementById("monthIntention").textContent =
        monthlyIntentions[currentMonthIndex];
}

function nextMonth() {
    currentMonthIndex = (currentMonthIndex + 1) % 12;
    updateCalendar();
}

function previousMonth() {
    currentMonthIndex = (currentMonthIndex + 11) % 12;
    updateCalendar();
}

document.getElementById("nextMonth")
    .addEventListener("click", nextMonth);

document.getElementById("prevMonth")
    .addEventListener("click", previousMonth);

document.getElementById("calendarPicture")
    .addEventListener("click", nextMonth);

updateCalendar();
