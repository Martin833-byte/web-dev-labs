"use strict";

const name = "Ada";
let labsCompleted = 6;
let isEnrolled = false;

labsCompleted = labsCompleted + 1;

console.log(`${name} has completed ${labsCompleted} labs.`);

const likeBtn = document.querySelector<HTMLButtonElement>("#like-btn");
const likeCount = document.querySelector<HTMLParagraphElement>("#like-count");
const likeMessage = document.querySelector<HTMLParagraphElement>("#like-message");
const goalsList = document.querySelector<HTMLUListElement>("#goals-list");
const themeBtn = document.querySelector<HTMLButtonElement>("#theme-btn");
const factBtn = document.querySelector<HTMLButtonElement>("#fact-btn");
const factDisplay = document.querySelector<HTMLParagraphElement>("#fact-display");
const locationBtn = document.querySelector<HTMLButtonElement>("#location-btn");
const locationDisplay = document.querySelector<HTMLParagraphElement>("#location-display");

function formatLikes(value: number | string): string {
    if (typeof value === "string") {
        return `${parseInt(value, 10)} likes`;
    }

    return `${value} likes`;
}

console.log(formatLikes(7));
console.log(formatLikes("7"));

interface UserLocation {
    latitude: number;
    longitude: number;
    accuracy?: number;
}

interface CatFact {
    fact: string;
    length: number;
}

type Theme = "light" | "dark";

function getStoredTheme(): Theme {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}

function applyStoredTheme(): void {
    if (getStoredTheme() === "dark") {
        document.body.classList.add("dark");
    }
}

applyStoredTheme();

const LikeCounter = {
    likes: Number(localStorage.getItem("likes")) || 0,

    increment(): void {
        this.likes = this.likes + 1;
        localStorage.setItem("likes", this.likes.toString());
        this.render();
    },

    render(): void {
        if (likeCount) {
            likeCount.textContent = formatLikes(this.likes);
        }

        if (likeMessage) {
            if (this.likes >= 10) {
                likeMessage.textContent = "Wow, thanks for all the likes!";
            } else if (this.likes >= 5) {
                likeMessage.textContent = "Glad you like it!";
            } else {
                likeMessage.textContent = "";
            }
        }
    }
};

if (likeBtn && likeCount) {
    likeBtn.addEventListener("click", function() {
        LikeCounter.increment();
    });
} else {
    console.warn("Like button or count element missing from the page");
}

LikeCounter.render();

if (themeBtn) {
    themeBtn.addEventListener("click", function() {
        document.body.classList.toggle("dark");

        const currentTheme: Theme =
            document.body.classList.contains("dark") ? "dark" : "light";

        localStorage.setItem("theme", currentTheme);
    });
}

const goals: string[] = ["HTML", "CSS", "JavaScript"];

if (goalsList) {
    goals.forEach(function(goal: string) {
        const item = document.createElement("li");
        item.textContent = goal;
        goalsList.appendChild(item);
    });
}

function getGreetingAfterDelay(): Promise<string> {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Hello from the future!");
        }, 800);
    });
}

async function showGreeting(): Promise<void> {
    const message = await getGreetingAfterDelay();
    console.log(message);
}

showGreeting();

async function loadFact(): Promise<void> {
    if (!factDisplay) {
        return;
    }

    factDisplay.textContent = "Loading...";

    try {
        const response = await fetch("https://catfact.ninja/fact");

        if (!response.ok) {
            throw new Error("Server responded with an error");
        }

        const data = await response.json() as CatFact;

        factDisplay.textContent = data.fact;

    } catch (error) {
        factDisplay.textContent = "Couldn't load a fact right now. Try again.";
        console.error(error);
    }
}

if (factBtn) {
    factBtn.addEventListener("click", loadFact);
}

if (locationBtn) {
    locationBtn.addEventListener("click", function() {
        if (!locationDisplay) {
            return;
        }

        if (!("geolocation" in navigator)) {
            locationDisplay.textContent = "Geolocation isn't supported.";
            return;
        }

        navigator.geolocation.getCurrentPosition(
            function(position) {
                const here: UserLocation = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    accuracy: position.coords.accuracy
                };

                locationDisplay.textContent =
                    `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
            },
            function(error) {
                if (locationDisplay) {
                    locationDisplay.textContent = "Location access was denied.";
                }

                console.warn(error);
            }
        );
    });
}