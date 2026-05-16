// CRAPS Alice App Logic

document.addEventListener("DOMContentLoaded", () => {
  let words = [];
  let currentIndex = 0;
  let intervalId = null;

  // Load words from words.json
  fetch("words.json")
    .then(response => response.json())
    .then(data => {
      words = data.words;
    })
    .catch(error => console.error("Error loading words.json:", error));

  // DOM elements
  const currentWordEl = document.getElementById("current-word");
  const previousWordEl = document.getElementById("previous-word");
  const historyListEl = document.getElementById("history-list");
  const startBtn = document.getElementById("start-btn");
  const stopBtn = document.getElementById("stop-btn");
  const clearBtn = document.getElementById("clear-btn");

  // Start scanning
  startBtn.addEventListener("click", () => {
    if (intervalId) return; // already running
    intervalId = setInterval(showNextWord, 3000); // every 3 seconds
  });

  // Stop scanning
  stopBtn.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = null;
  });

  // Clear history
  clearBtn.addEventListener("click", () => {
    historyListEl.innerHTML = "";
  });

  // Show next word
  function showNextWord() {
    if (words.length === 0) return;

    const word = words[currentIndex];
    previousWordEl.textContent = currentWordEl.textContent;
    currentWordEl.textContent = word;
    currentWordEl.classList.add("flash");

    // Remove flash after animation
    setTimeout(() => {
      currentWordEl.classList.remove("flash");
    }, 600);

    // Add to history with timestamp
    const li = document.createElement("li");
    const time = new Date().toLocaleTimeString();
    li.innerHTML = `<span class="time">${time}</span> ${word}`;
    historyListEl.prepend(li);

    // Move index forward
    currentIndex = (currentIndex + 1) % words.length;
  }
});
