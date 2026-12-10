const winInput = document.getElementById("win-input");
const addWinButton = document.getElementById("add-win-btn");
const winsList = document.getElementById("wins-list");
const winsCount = document.getElementById("wins-count");
const streakCount = document.getElementById("streak-count");

let wins = JSON.parse(localStorage.getItem("wins")) || [];

// Update counter
function updateCount() {
    winsCount.textContent = "Wins Today: " + wins.length;
}

// Save wins
function saveWins() {
    localStorage.setItem("wins", JSON.stringify(wins));
}

// Get unique dates
function getUniqueDates() {
    const dates = wins.map(win => win.date);

    return [...new Set(dates)];
}

function updateStreak() {
    const uniqueDates = getUniqueDates();

    console.log(uniqueDates);

    streakCount.textContent =
        "🔥 Current Streak: " + uniqueDates.length + " Days";
}


// Display a win
function displayWin(win) {
    const newWin = document.createElement("li");

    const winTextNode = document.createTextNode(
        `${win.text} (${win.date}) `
    );

    newWin.appendChild(winTextNode);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {

        wins = wins.filter(item => item !== win);

        newWin.remove();

        saveWins();
        updateCount();
        updateStreak();
    });


    newWin.appendChild(deleteButton);

    winsList.appendChild(newWin);
}

// Load saved wins
wins.forEach(function (win) {
    displayWin(win);
});

updateCount();

console.log(getUniqueDates());

// Add new win
addWinButton.addEventListener("click", function () {

    const winText = winInput.value.trim();

    if (winText === "") {
        return;
    }

    const win = {
        text: winText,
        date: new Date().toISOString().split("T")[0]
    };

    wins.push(win);

    displayWin(win);

    saveWins();
    updateCount();
    updateStreak();

    winInput.value = "";
});
