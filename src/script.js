"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const name = "Ada";
let labsCompleted = 6;
let isEnrolled = false;
labsCompleted = labsCompleted + 1;
console.log(`${name} has completed ${labsCompleted} labs.`);
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
const likeMessage = document.querySelector("#like-message");
const goalsList = document.querySelector("#goals-list");
const themeBtn = document.querySelector("#theme-btn");
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");
function formatLikes(value) {
    if (typeof value === "string") {
        return `${parseInt(value, 10)} likes`;
    }
    return `${value} likes`;
}
console.log(formatLikes(7));
console.log(formatLikes("7"));
function getStoredTheme() {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}
function applyStoredTheme() {
    if (getStoredTheme() === "dark") {
        document.body.classList.add("dark");
    }
}
applyStoredTheme();
const LikeCounter = {
    likes: Number(localStorage.getItem("likes")) || 0,
    increment() {
        this.likes = this.likes + 1;
        localStorage.setItem("likes", this.likes.toString());
        this.render();
    },
    render() {
        if (likeCount) {
            likeCount.textContent = formatLikes(this.likes);
        }
        if (likeMessage) {
            if (this.likes >= 10) {
                likeMessage.textContent = "Wow, thanks for all the likes!";
            }
            else if (this.likes >= 5) {
                likeMessage.textContent = "Glad you like it!";
            }
            else {
                likeMessage.textContent = "";
            }
        }
    }
};
if (likeBtn && likeCount) {
    likeBtn.addEventListener("click", function () {
        LikeCounter.increment();
    });
}
else {
    console.warn("Like button or count element missing from the page");
}
LikeCounter.render();
if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        const currentTheme = document.body.classList.contains("dark") ? "dark" : "light";
        localStorage.setItem("theme", currentTheme);
    });
}
const goals = ["HTML", "CSS", "JavaScript"];
if (goalsList) {
    goals.forEach(function (goal) {
        const item = document.createElement("li");
        item.textContent = goal;
        goalsList.appendChild(item);
    });
}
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
async function loadFact() {
    if (!factDisplay) {
        return;
    }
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
if (factBtn) {
    factBtn.addEventListener("click", loadFact);
}
if (locationBtn) {
    locationBtn.addEventListener("click", function () {
        if (!locationDisplay) {
            return;
        }
        if (!("geolocation" in navigator)) {
            locationDisplay.textContent = "Geolocation isn't supported.";
            return;
        }
        navigator.geolocation.getCurrentPosition(function (position) {
            const here = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy
            };
            locationDisplay.textContent =
                `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
        }, function (error) {
            if (locationDisplay) {
                locationDisplay.textContent = "Location access was denied.";
            }
            console.warn(error);
        });
    });
}
//# sourceMappingURL=script.js.map