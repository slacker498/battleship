import "./styles.css";
import { populateGameBoard, resetGame, startGame1VC, startGame1V1, getPlacementsFromModal } from "./dom.js";

const realPlayerBoard = document.querySelector(".main .player1 div.board");
const computerPlayerBoard = document.querySelector(".main .player2 div.board");
const startBtn = document.querySelector("button#new-game");
const currPlayerP = document.querySelector("p#current-player");
const compVsHumanBtn = document.querySelector("button#game1vc");
const humanVsHumanBtn = document.querySelector("button#game1v1");
const dialog = document.querySelector("dialog#new-game");
const cancelBtn = document.querySelector("button#cancel-dialog");
const resetBtn = document.querySelector("button#reset-btn");
const player1H1 = document.querySelector(".player1 h1");
const player2H1 = document.querySelector(".player2 h1");
const chooseShips = document.querySelector("dialog#place-ships");

startBtn.addEventListener("click", () => {
    dialog.showModal();
});

resetBtn.addEventListener("click", () => {
    dialog.close();
    resetGame(realPlayerBoard, computerPlayerBoard, currPlayerP, player1H1, player2H1);
});

cancelBtn.addEventListener("click", () => {
    dialog.close();
});

compVsHumanBtn.addEventListener("click", () => {
    startGame1VC(realPlayerBoard, computerPlayerBoard, currPlayerP, player1H1, player2H1);
    dialog.close();
});

humanVsHumanBtn.addEventListener("click", async () => {
    await getPlacementsFromModal(chooseShips, realPlayerBoard, computerPlayerBoard, currPlayerP, player1H1, player2H1);
    startGame1V1(realPlayerBoard, computerPlayerBoard, currPlayerP, player1H1, player2H1);
    dialog.close();  
});

populateGameBoard(realPlayerBoard);
populateGameBoard(computerPlayerBoard);

console.log("Webpack dev setup successful!")