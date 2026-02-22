import "./styles.css";
import { populateGameBoard, startGame } from "./dom.js";

const realPlayerBoard = document.querySelector(".main .player1 div.board");
const computerPlayerBoard = document.querySelector(".main .player2 div.board");
const startBtn = document.querySelector("button#new-game");
const currPlayerP = document.querySelector("p#current-player");
startBtn.addEventListener("click", () => {
    startGame(realPlayerBoard, computerPlayerBoard, currPlayerP);
});

populateGameBoard(realPlayerBoard);
populateGameBoard(computerPlayerBoard);

console.log("Webpack dev setup successful!")