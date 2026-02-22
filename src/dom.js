import { Player } from "./classes.js";
let player1;
let player2;
let currPlayer;

function populateGameBoard(div) {
    div.querySelectorAll("div").forEach((child) => child.remove());
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const gridBox = document.createElement("div");
            gridBox.classList.add(`coor-${i+1}${j+1}`);
            div.append(gridBox);
        }
    }
}

function renderShipsOnBoard(player, DOMBoard, currPlayerP, oppDOMBoard) {
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) { 
            let obj = player.gameboard.board[i][j];
            const div = DOMBoard.querySelector(`div.coor-${i+1}${j+1}`);
            
            if (obj.shipReference && !obj.hit) {
                if (player.type != "computer") div.style.backgroundColor = "rgb(100, 157, 204)"; // disable after testing for computer
            }
            if (player.type == "computer") { // Player vs Computer
                div.addEventListener("click", () => {
                    player.gameboard.receiveAttack(i, j);
                    if (obj.shipReference && obj.hit) {
                        div.style.backgroundColor = "rgba(226, 39, 26, 1)";
                    } else if (!obj.shipReference && obj.visited) {
                        div.style.backgroundColor = "rgba(33, 226, 26, 1)";
                    }
                    

                    // I know the below in this block is just wrong but it works
                    currPlayer = (player == player1)? player2: player1;
                    currPlayerP.textContent = currPlayer.name;

                    let r, c;
                    let oppositionObj;
                    do {
                        r = Math.floor(Math.random() * 10);
                        c = Math.floor(Math.random() * 10);
                        oppositionObj = player1.gameboard.board[r][c]
                    } while ((oppositionObj.hit && oppositionObj.shipReference) ||
                            (oppositionObj.visited && !oppositionObj.shipReference) &&
                            (!player1.gameboard.allShipsAreSunk() && !player2.gameboard.allShipsAreSunk())
                        );
                    console.log(""+r+c)
                    player1.gameboard.receiveAttack(r, c);

                    const oppositionDiv = oppDOMBoard.querySelector(`div.coor-${r+1}${c+1}`);
                    if (oppositionObj.shipReference && oppositionObj.hit) {
                        oppositionDiv.style.backgroundColor = "rgba(226, 39, 26, 1)";
                    } else if (!oppositionObj.shipReference && oppositionObj.visited) {
                        oppositionDiv.style.backgroundColor = "rgba(33, 226, 26, 1)";
                    }
                    currPlayer = (player == player1)? player2: player1;
                    currPlayerP.textContent = currPlayer.name;
                });
            }

            // 2-Player Game (to be done later)
            if (player1.type == player2.type == "real") {

            }

            // End game functionality
            div.addEventListener("click", () => {
                if (player1.gameboard.allShipsAreSunk() || player2.gameboard.allShipsAreSunk()) {
                    document.querySelectorAll(".main .board div").forEach( div => div.replaceWith(div.cloneNode(true)));
                    if (player.type == "computer") {
                        const winnerTxt = document.querySelector(".player1 h2");
                        winnerTxt.textContent = "Winner";
                    } else {
                        const winnerTxt = document.querySelector(".player2 h2");
                        winnerTxt.textContent = "Winner";
                    }
                    
                }               
            });
        }
    }
}

function randomizeShipPlacements(player) {
    const ships = player.gameboard.ships;
    for (let ship in ships) {
        let r1, c1, r2, c2;
        let rangeIsNotEmpty = true;
        do {
            r1 = Math.floor(Math.random() * ships[ship].length);
            c1 = Math.floor(Math.random() * ships[ship].length);
            
            let alignment = (Math.floor(Math.random() * 2) == 0)? "h": "v";
            if (alignment == "h") {
                r2 = r1;
                c2 = c1 + ships[ship].length - 1;
            } else {
                c2 = c1;
                r2 = r1 + ships[ship].length - 1;
            }
            
            if (alignment == "h") rangeIsNotEmpty &&= player.gameboard.board[r1].slice(c1, c2+1).reduce((bool, curr) => bool && curr.visited, true);
            else {
                for (let i = 0; i < ships[ship].length; i++) {
                    rangeIsNotEmpty ||= player.gameboard.board[r1+i][c1].visited;
                }
            }
            console.log(rangeIsNotEmpty)
        } while (rangeIsNotEmpty);
        console.log("" + ship, r1 + " " + c1 + " "+ r2, c2)
        player.gameboard.placeShipOnCoordinates(ship, r1, c1, r2, c2);
        rangeIsNotEmpty = true;
    }    

}

function startGame(player1BoardDiv, player2BoardDiv, currPlayerP) {
    
    player1 = new Player("You", "real");
    player2 = new Player("Computer", "computer");
    currPlayer = player1;
    currPlayerP.textContent = currPlayer.name;

    player1BoardDiv.innerHTML = "";
    populateGameBoard(player1BoardDiv);
    player2BoardDiv.innerHTML = "";
    populateGameBoard(player2BoardDiv);
    currPlayerP.textContent = currPlayer.name;
    document.querySelectorAll(".main .winner-txt").forEach( node => node.textContent = "")

    // Static placement of ships
    // player1.gameboard.placeShipOnCoordinates("cruiser", 0, 0, 0, 2);
    // player1.gameboard.placeShipOnCoordinates("carrier", 1, 0, 1, 4);
    // player1.gameboard.placeShipOnCoordinates("battleship", 2, 0, 2, 3);
    // player1.gameboard.placeShipOnCoordinates("submarine", 3, 0, 3, 2);
    // player1.gameboard.placeShipOnCoordinates("destroyer", 7, 0, 7, 1);

    // player2.gameboard.placeShipOnCoordinates("cruiser", 0, 0, 0, 2);
    // player2.gameboard.placeShipOnCoordinates("carrier", 1, 0, 1, 4);
    // player2.gameboard.placeShipOnCoordinates("battleship", 2, 0, 2, 3);
    // player2.gameboard.placeShipOnCoordinates("submarine", 6, 0, 6, 2);
    // player2.gameboard.placeShipOnCoordinates("destroyer", 4, 0, 4, 1);
    randomizeShipPlacements(player1);
    randomizeShipPlacements(player2);

    renderShipsOnBoard(player1, player1BoardDiv, currPlayerP, player2BoardDiv);
    renderShipsOnBoard(player2, player2BoardDiv, currPlayerP, player1BoardDiv);
    console.log("Game is starting!");
}


export {populateGameBoard, startGame};