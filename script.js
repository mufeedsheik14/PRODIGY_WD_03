
let currentPlayer = "X";
let gameActive = true;

let scoreX = 0;
let scoreO = 0;

let board = ["", "", "", "", "", "", "", "", ""];

const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach((cell, index) => {
    cell.addEventListener("click", function() {

        if (board[index] !== "" || !gameActive) {
            return;
        }

        board[index] = currentPlayer;
        cell.textContent = currentPlayer;

        checkWinner();

    });
});

function checkWinner() {

    let won = false;

    for (let condition of winningConditions) {

        let [a, b, c] = condition;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            won = true;
            break;
        }
    }

    if (won) {

        status.textContent = "Player " + currentPlayer + " Wins!";

        if (currentPlayer === "X") {
            scoreX++;
            document.getElementById("scoreX").textContent = scoreX;
        } else {
            scoreO++;
            document.getElementById("scoreO").textContent = scoreO;
        }

        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        status.textContent = "Match Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    status.textContent = "Player " + currentPlayer + "'s Turn";
}

document.getElementById("restart").addEventListener("click", function() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {
        cell.textContent = "";
    });

    status.textContent = "Player X's Turn";
});
