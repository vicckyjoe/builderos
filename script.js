const winInput = document.getElementById("win-input");
const addWinButton = document.getElementById("add-win-btn");
const winsList = document.getElementById("wins-list");
const winsCount = document.getElementById("wins-count");

let wins = JSON.parse(localStorage.getItem("wins")) || [];

// Update counter
function updateCount() {
    winsCount.textContent = "Wins Today: " + wins.length;
}

// Save wins
function saveWins() {
    localStorage.setItem("wins", JSON.stringify(wins));
}

// Create a win item
function displayWin(winText) {
    const newWin = document.createElement("li");

    const winTextNode = document.createTextNode(winText + " ");
    newWin.appendChild(winTextNode);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
        wins = wins.filter(win => win !== winText);

        newWin.remove();

        saveWins();
        updateCount();
    });

    newWin.appendChild(deleteButton);

    winsList.appendChild(newWin);
}

// Load saved wins
wins.forEach(function (win) {
    displayWin(win);
});

updateCount();

// Add new win
addWinButton.addEventListener("click", function () {
    const winText = winInput.value.trim();

    if (winText === "") {
        return;
    }

    wins.push(winText);

    displayWin(winText);

    saveWins();
    updateCount();

    winInput.value = "";
});