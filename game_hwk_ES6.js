// On page load -> generate game board
window.onload = () => {
    console.log("Page Loaded");
    setRandomTileOrder(12);
    setTiles();
};

// Global variables
let i = 0;
let clicks;
let timeScore;

// Start button initiates game and starts counter
const startButton = document.getElementById("startGame");
startButton.addEventListener("click", startGame);

const startGame = () => {
    tiles.forEach(tile => tile.addEventListener("click", displayTile));
    resetTiles();
    startButton.disabled = true;
    console.log(randomOrderArray);
    startTimer();
};

// End button stops the game
document.getElementById("endGame").addEventListener("click", endGame);

const endGame = () => {
    const endTimer = () => {
        timeScore = document.getElementById("timer").innerText;
        console.log(timeScore);
        clearInterval(timer);
    };

    randomOrderArray = [];
    startButton.innerText = "New Game";
    startButton.disabled = false;
    endTimer();
    calculateScore();
};

// Create random number function -> generates array of 12 random numbers
let randomOrderArray = [];
const setRandomTileOrder = numberOfTiles => {
    while (randomOrderArray.length < numberOfTiles) {
        let randomNum = Math.floor(Math.random() * numberOfTiles) + 1;

        if (!randomOrderArray.includes(randomNum)) {
            randomOrderArray.push(randomNum);
        }
    }
};

// Set tiles variable for use throughout code
const tiles = document.querySelectorAll(".gametile");

const setTiles = () => {
    for (let tile of tiles) {
        tile.innerHTML = randomOrderArray[i];
        i++;

        // Replace numerical values with icon pairs
        if (tile.innerText < 3) {
            tile.innerHTML = rocket;
            tile.setAttribute("icon", "rocket");
        } else if (tile.innerHTML < 5) {
            tile.innerHTML = bacteria;
            tile.setAttribute("icon", "bacteria");
        } else if (tile.innerHTML < 7) {
            tile.innerHTML = cocktail;
            tile.setAttribute("icon", "cocktail");
        } else if (tile.innerHTML < 9) {
            tile.innerHTML = football;
            tile.setAttribute("icon", "football");
        } else if (tile.innerHTML < 11) {
            tile.innerHTML = pizza;
            tile.setAttribute("icon", "pizza");
        } else if (tile.innerHTML < 13) {
            tile.innerHTML = kiwi;
            tile.setAttribute("icon", "kiwi");
        } else {
            console.log("Error: too many tiles");
        }
    }
};

// Timer Function -> starts/stops timer
let count;
let timer;

const startTimer = () => {
    clearInterval(timer);
    count = 0;
    timer = setInterval(() => {
        document.getElementById("timer").firstChild.innerText = count++;
        if (count === 60) {
            clearInterval(timer);
            document.getElementById("timer").firstChild.innerText = "Game Over";
        }
    }, 1000);
};

// Icons
const football = `<i class="fas fa-football-ball"></i>`;
const mask = `<i class="fas fa-ufo"></i>`;
const pizza = `<i class="fas fa-pizza-slice"></i>`;
const lightning = `<i class="far fa-bolt"></i>`;
const bulb = `<i class="fal fa-lightbulb"></i>`;
const rocket = `<i class="fas fa-rocket"></i>`;
const bacteria = `<i class="fas fa-bacterium"></i>`;
const kiwi = `<i class="fas fa-kiwi-bird"></i>`;
const cocktail = `<i class="fas fa-cocktail"></i>`;

// Game state vars
let selectedTile = "";
let tileIcon;
let tileIcons = [];
let tileIds = [];
let n = 0;

// Display tile
const displayTile = e => {
    e.target.classList.remove("hideTile");
    e.target.classList.add("displayTile");

    tileIcon = e.target.getAttribute("icon");
    tileIcons.push(tileIcon);

    const tileId = e.target.getAttribute("id");
    tileIds.push(tileId);

    countMoves();

    if (tileIcons.length % 2 === 0) {
        checkMatch(tileIcons, tileIds, n);
        n += 2;
    }
};

const checkMatch = (tileIcons, tileIds, n) => {
    if (tileIcons[n] !== tileIcons[n + 1]) {
        console.log("no match");
        setTimeout(() => {
            document.getElementById(tileIds[n]).classList.remove("displayTile");
            document.getElementById(tileIds[n + 1]).classList.remove("displayTile");
        }, 1000);
    } else {
        console.log("match");
        document.getElementById(tileIds[n]).style.backgroundColor = "green";
        document.getElementById(tileIds[n + 1]).style.backgroundColor = "green";
        document.getElementById(tileIds[n]).setAttribute("guess", "correct");
        document.getElementById(tileIds[n + 1]).setAttribute("guess", "correct");
        document.getElementById(tileIds[n]).removeEventListener("click", displayTile);
        document.getElementById(tileIds[n + 1]).removeEventListener("click", displayTile);
    }
};

// Count clicks
const countMoves = () => {
    clicks = n;
    document.getElementById("clicks").firstChild.innerHTML = clicks;
};

// Clear tiles when new game starts
const clearTiles = () => {
    for (let tile of tiles) {
        tile.style.fontSize = "0em";
        tile.style.backgroundColor = "#44445a";
    }
};

// Calculate score
const calculateScore = () => {
    timeScore = parseInt(timeScore);
    const calculatedScore = timeScore + clicks;
    console.log(calculatedScore);
    document.querySelector("#score").firstChild.innerHTML = calculatedScore;
};

// Generate random RGB color
let newRGB;

const generateRGBVal = () => {
    const generateRandomColor = () => Math.round(Math.random() * 255);

    const rgbValue = [];
    for (let i = 0; i <= 2; i++) {
        rgbValue.push(generateRandomColor());
    }
    newRGB = `rgb(${rgbValue[0]},${rgbValue[1]},${rgbValue[2]})`;
    return newRGB;
};

// Reset tiles
const resetTiles = () => {
    for (let tile of tiles) {
        tile.style.backgroundColor = "#44445a";
        tile.removeAttribute("state");
        tile.classList.remove("hideTile");
        tile.classList.remove("displayTile");
    }
};
