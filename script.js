"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Martin Guzman Lab 12//
const name = "Ada";
let labsCompleted = 6;
let isEnrolled = false;
labsCompleted = labsCompleted + 1;
console.log(`${name} has completed ${labsCompleted} labs.`);
const likeBtn = document.querySelector<HTMLButtonElement>("#like-btn");
const likeCount = document.querySelector<HTMLParagraphElement>("#like-count");

if (likeBtn && likeCount) {
likeBtn.addEventListener("click", function() {
LikeCounter.increment();
});
} else {
console.warn("Like button or count element missing from the page");
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}
let likes = 0;
function incrementLikes() {
    likes = likes + 1;
    updateLikeDisplay();
}
const likeMessage = document.querySelector("#like-message");
function updateLikeDisplay() {
    likeCount.textContent = `${likes} likes`;
    if (likes >= 10) {
        likeMessage.textContent = "Wow, thanks for all the likes!";
    }
    else if (likes >= 5) {
        likeMessage.textContent = "Glad you like it!";
    }
    else {
        likeMessage.textContent = "";
    }
}
likeBtn.addEventListener("click", incrementLikes);
const themeBtn = document.querySelector("#theme-btn");
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
});
const goals = ["HTML", "CSS", "JavaScript"];
goals.forEach(function (goal) {
    const item = document.createElement("li");
    item.textContent = goal;
    goalsList.appendChild(item);
});
if (likeBtn) {
    likeBtn.addEventListener("click", incrementLikes);
}
else {
    console.warn("like-btn not found on this page");
}
const LikeCounter = {
    likes: Number(localStorage.getItem("likes")) || 0,
    increment() {
        this.likes = this.likes + 1;
        localStorage.setItem("likes", this.likes.toString());
        this.render();
    },
    render() {
        likeCount.textContent = `${this.likes} likes`;
    }
};
LikeCounter.render();
function getGreetingAfterDelay() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Hello from the future!");
        }, 800);
    });
}
async function showGreeting() {
    const message = await getGreetingAfterDelay();
    console.log(message);
}
showGreeting();
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");
async function loadFact() {
    factDisplay.textContent = "Loading...";
    try {
        const response = await fetch("https://catfact.ninja/fact");
        if (!response.ok) {
            throw new Error("Server responded with an error");
        }
        const data = await response.json();
        factDisplay.textContent = data.fact;
    }
    catch (error) {
        factDisplay.textContent = "Couldn't load a fact right now. Try again.";
        console.error(error);
    }
}
factBtn.addEventListener("click", loadFact);
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");
locationBtn.addEventListener("click", function () {
    if (!("geolocation" in navigator)) {
        locationDisplay.textContent =
            "Geolocation isn't supported.";
        return;
    }
    navigator.geolocation.getCurrentPosition(function (position) {
        const lat = position.coords.latitude.toFixed(2);
        const lon = position.coords.longitude.toFixed(2);
        locationDisplay.textContent = `You're near ${lat}, ${lon}`;
    }, function (error) {
        locationDisplay.textContent =
            "Location access was denied.";
        console.warn(error);
    });
});
//# sourceMappingURL=script.js.map