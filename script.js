// CREATE SNOW
const snowContainer = document.getElementById("snow");

for (let i = 0; i < 65; i++) {
  const flake = document.createElement("span");

  flake.className = "snowflake";
  flake.textContent = "❄";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = `${Math.random() * 10 + 7}px`;
  flake.style.animationDuration = `${Math.random() * 9 + 8}s`;
  flake.style.animationDelay = `${Math.random() * 10}s`;

  snowContainer.appendChild(flake);
}

// ELEMENTS
const song = document.getElementById("christmasSong");
const welcome = document.getElementById("welcome");
const enterBtn = document.getElementById("enterBtn");
const main = document.getElementById("main");
const musicBtn = document.getElementById("musicBtn");

// REVEAL WEBSITE
function revealWebsite() {
  welcome.classList.add("hidden");
  main.classList.add("visible");
}

// START MUSIC
async function startMusic() {
  // Reveal the website immediately
  revealWebsite();

  // Try to play the music separately
  try {
    await song.play();
    musicBtn.textContent = "Ⅱ Pause Christmas Music";
  } catch (error) {
    console.log("Music playback failed:", error);
    musicBtn.textContent = "♫ Play Christmas Music";
  }
}

// ATTEMPT AUTOPLAY
window.addEventListener("load", async () => {
  try {
    await song.play();
    revealWebsite();
    musicBtn.textContent = "Ⅱ Pause Christmas Music";
  } catch (error) {
    // Browser blocked autoplay.
    // Keep the welcome screen visible.
  }
});

// ENTER CHRISTMAS
enterBtn.addEventListener("click", startMusic);

// PAUSE AND RESUME
musicBtn.addEventListener("click", async () => {
  if (song.paused) {
    await startMusic();
  } else {
    song.pause();
    musicBtn.textContent = "♫ Play Christmas Music";
  }
});

// SHARE
document.getElementById("shareBtn").addEventListener("click", async () => {
  const data = {
    title: "Merry Christmas | RAY DIGITAL",
    text: "Wishing you a Christmas filled with love, joy, peace and God's blessings!",
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(data);
    } else {
      await navigator.clipboard.writeText(`${data.text} ${data.url}`);
      alert("Christmas greeting copied!");
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      alert("Unable to share right now.");
    }
  }
});