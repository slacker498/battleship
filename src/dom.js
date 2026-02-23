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

function renderShipsOnBoard(player, DOMBoard, currPlayerP, oppDOMBoard, player1H1, player2H1) {
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) { 
            let obj = player.gameboard.board[i][j];
            const div = DOMBoard.querySelector(`div.coor-${i+1}${j+1}`);
            
            if (obj.shipReference && !obj.hit) {
                if (player.type != "computer") div.style.backgroundColor = "rgb(100, 157, 204)"; // disable after testing for computer
                if (player1.type == player2.type && player2.type == "real") div.style.backgroundColor = "white"; // enable after testing for computer
            }

            // The ff 2 conditions only work for 2 players
            if (obj.shipReference && obj.hit) {
                div.style.backgroundColor = "rgba(226, 39, 26, 1)";
            }
            if (!obj.shipReference && obj.visited) {
                div.style.backgroundColor = "rgba(33, 226, 26, 1)";
            }

            if (player.type == "computer") { // Player vs Computer
                div.addEventListener("click", () => {
                    if (obj.shipReference && obj.hit) return;
                    if (!obj.shipReference && obj.visited) return;

                    player.gameboard.receiveAttack(i, j);
                    if (obj.shipReference && obj.hit) {
                        div.style.backgroundColor = "rgba(226, 39, 26, 1)";
                        div.classList.add("hit");
                    } else if (!obj.shipReference && obj.visited) {
                        div.style.backgroundColor = "rgba(33, 226, 26, 1)";
                    }
                    

                    // I know the below in this block is just wrong but it works
                    if (currPlayer == player1) currPlayer = player2;
                    else currPlayer = player2;

                    // Polish intelligence
                    let intelligence = (Math.floor(Math.random() * 3) == 0)? "dumb": "smart"; // ensures smart play for most of the time while playing dumb to discover new places
                    console.log(intelligence);
                    let r, c;
                    let oppositionObj;

                    if (intelligence == "smart") {
                        console.log(oppDOMBoard.querySelectorAll("div.hit").length)
                        if (oppDOMBoard.querySelectorAll("div.hit").length <= 1) {
                            intelligence = "dumb";
                        } else {
                            // The following counter helps prevent infinite loops from occuring
                            let tries = 0;
                            do {
                                let oppDivNum = oppDOMBoard.querySelectorAll("div.hit")
                                                    .item( Math.floor( Math.random() * oppDOMBoard.querySelectorAll("div.hit").length) )
                                                    .classList[0].substring(5);
                                console.log(oppDivNum)
                                let alignment = (Math.floor(Math.random() * 2) == 0)? "h": "v";

                                r = ((alignment == "h")? Number(oppDivNum.at(0)): Number(oppDivNum.at(0)) + 1 )-1;
                                if (r > 9) r = 9;
                                if (r < 0) r = 0;
                                c = ((alignment == "h")? Number(oppDivNum.at(1)) + 1: Number(oppDivNum.at(1)) )-1;
                                if (c > 9) c = 9;
                                if (c < 0) c = 0;
                                oppositionObj = player1.gameboard.board[r][c]

                                tries++;

                                if (tries >= 15) {
                                    intelligence = "dumb";
                                    break;
                                }
                            } while ((oppositionObj.hit && oppositionObj.shipReference) ||
                                    (oppositionObj.visited && !oppositionObj.shipReference) &&
                                    (!player1.gameboard.allShipsAreSunk() && !player2.gameboard.allShipsAreSunk())
                                );
                            console.log(""+r+c)
                            player1.gameboard.receiveAttack(r, c);
                        }
                    }

                    if (intelligence == "dumb") {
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
                    }

                    const oppositionDiv = oppDOMBoard.querySelector(`div.coor-${r+1}${c+1}`);
                    if (oppositionObj.shipReference && oppositionObj.hit) {
                        oppositionDiv.style.backgroundColor = "rgba(226, 39, 26, 1)";
                        oppositionDiv.classList.add("hit");
                    } else if (!oppositionObj.shipReference && oppositionObj.visited) {
                        oppositionDiv.style.backgroundColor = "rgba(33, 226, 26, 1)";
                    }
                    if (currPlayer == player1) currPlayer = player2;
                    else currPlayer = player2;
                    currPlayerP.textContent = currPlayer.name;
                });
            }

            // 2-Player Game
            if (player1.type == player2.type && player2.type == "real") {
                div.addEventListener("click", () => {
                    if (obj.shipReference && obj.hit) return;
                    if (!obj.shipReference && obj.visited) return;

                    player.gameboard.receiveAttack(i, j);
                    if (obj.shipReference && obj.hit) {
                        div.style.backgroundColor = "rgba(226, 39, 26, 1)";
                        div.classList.add("hit");
                    } else if (!obj.shipReference && obj.visited) {
                        div.style.backgroundColor = "rgba(33, 226, 26, 1)";
                    }
                    
                    if (currPlayer == player1) currPlayer = player2;
                    else currPlayer = player2;
                    currPlayerP.textContent = currPlayer.name;

                    if (player == player1) {
                        player1H1.textContent = "";
                        player2H1.textContent = player2.name;
                        populateGameBoard(oppDOMBoard);
                        renderShipsOnBoard(player2, oppDOMBoard, currPlayerP, DOMBoard, player1H1, player2H1);
                        DOMBoard.innerHTML = "";
                        
                    } else {
                        player2H1.textContent = "";
                        player1H1.textContent = player1.name
                        populateGameBoard(oppDOMBoard);
                        renderShipsOnBoard(player1, oppDOMBoard, currPlayerP, DOMBoard, player1H1, player2H1);
                        DOMBoard.innerHTML = "";
                        
                    }
                    
                });

            }

            // End game functionality
            div.addEventListener("click", () => {
                if (player1.gameboard.allShipsAreSunk() || player2.gameboard.allShipsAreSunk()) {
                    document.querySelectorAll(".main .board div").forEach( div => div.replaceWith(div.cloneNode(true)));
                    if (player2.gameboard.allShipsAreSunk()) {
                        const winnerTxt = document.querySelector(".player1 h2");
                        winnerTxt.textContent = "Winner";
                    } else {
                        const winnerTxt = document.querySelector(".player2 h2");
                        winnerTxt.textContent = "Winner";
                    }

                    // 2-Player Game
                    if (player1.type == player2.type && player2.type == "real") {
                        DOMBoard.innerHTML = "";
                        player1H1.textContent = player1.name;
                    
                        oppDOMBoard.innerHTML = "";
                        player2H1.textContent = player2.name

                        populateGameBoard(DOMBoard);
                        populateGameBoard(oppDOMBoard);

                        renderShipsOnBoard(player2, oppDOMBoard, currPlayerP, DOMBoard, player1H1, player2H1);
                        renderShipsOnBoard(player1, oppDOMBoard, currPlayerP, DOMBoard, player1H1, player2H1);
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
        out: do {
            r1 = Math.floor(Math.random() * (10 - ships[ship].length));
            c1 = Math.floor(Math.random() * (10 - ships[ship].length));
            
            let alignment = (Math.floor(Math.random() * 2) == 0)? "h": "v";
            if (alignment == "h") {
                r2 = r1;
                c2 = c1 + ships[ship].length - 1;

                let arr = player.gameboard.board[r1].slice(c1, c2+1);
                for (let i = 0; i < ships[ship].length; i++) {
                    if (arr[i].visited) {
                        rangeIsNotEmpty = true;
                        continue out;
                    }
                    rangeIsNotEmpty &&= arr[i].visited;
                }

            } else {
                c2 = c1;
                r2 = r1 + ships[ship].length - 1;

                for (let i = 0; i < ships[ship].length; i++) {
                    let obj = player.gameboard.board[r1+i][c1];
                    rangeIsNotEmpty &&= obj.visited;
                    if (obj.visited) {
                        rangeIsNotEmpty = true;
                        continue out;
                    } 
                }
            }
            console.log(rangeIsNotEmpty)
        } while (rangeIsNotEmpty);
        console.log("" + ship, r1 + " " + c1 + " "+ r2, c2)
        player.gameboard.placeShipOnCoordinates(ship, r1, c1, r2, c2);
    }    

}

function resetGame(player1BoardDiv, player2BoardDiv, currPlayerP, player1H1, player2H1) {
    player1BoardDiv.innerHTML = "";
    populateGameBoard(player1BoardDiv);
    player2BoardDiv.innerHTML = "";
    populateGameBoard(player2BoardDiv);

    player1H1.textContent = player1.name;
    player2H1.textContent = player2.name;

    currPlayerP.textContent = currPlayer.name;
    document.querySelectorAll(".main .winner-txt").forEach( node => node.textContent = "");
}

function startGame1VC(player1BoardDiv, player2BoardDiv, currPlayerP, player1H1, player2H1) {
    
    player1 = new Player("You", "real");
    player2 = new Player("Computer", "computer");
    currPlayer = player1;
    currPlayerP.textContent = currPlayer.name;
    player1H1.textContent = player1.name;
    player2H1.textContent = player2.name;

    player1BoardDiv.innerHTML = "";
    populateGameBoard(player1BoardDiv);
    player2BoardDiv.innerHTML = "";
    populateGameBoard(player2BoardDiv);
    currPlayerP.textContent = currPlayer.name;
    document.querySelectorAll(".main .winner-txt").forEach( node => node.textContent = "")

    randomizeShipPlacements(player1);
    randomizeShipPlacements(player2);

    renderShipsOnBoard(player1, player1BoardDiv, currPlayerP, player2BoardDiv);
    renderShipsOnBoard(player2, player2BoardDiv, currPlayerP, player1BoardDiv);
    console.log("Game is starting!");
}

function startGame1V1(player1BoardDiv, player2BoardDiv, currPlayerP, player1H1, player2H1) {
    player1 = new Player("Player1", "real");
    player2 = new Player("Player2", "real");

    currPlayer = player1;
    currPlayerP.textContent = currPlayer.name;
    player1H1.textContent = player1.name;
    player2H1.textContent = player2.name;

    player1BoardDiv.innerHTML = "";
    populateGameBoard(player1BoardDiv);
    player2BoardDiv.innerHTML = "";
    populateGameBoard(player2BoardDiv);
    currPlayerP.textContent = currPlayer.name;
    document.querySelectorAll(".main .winner-txt").forEach( node => node.textContent = "")

    randomizeShipPlacements(player1);
    randomizeShipPlacements(player2);

    player1BoardDiv.innerHTML = "";
    player1H1.textContent = "";
    renderShipsOnBoard(player2, player2BoardDiv, currPlayerP, player1BoardDiv, player1H1, player2H1);
    console.log("Game is starting!");
}

async function getPlacementsFromModal(dialog, realPlayerBoard, computerPlayerBoard, currPlayerP, player1H1, player2H1) {
    dialog.showModal();

    const continueBtn = document.createElement("button");
    continueBtn.textContent = "Continue";
    dialog.append(continueBtn);
    const DOMBoard = dialog.querySelector("div.board");

    // player1 = new Player("Player1", "real");
    // player2 = new Player("Player2", "real");
    // randomizeShipPlacements(player1);
    // dialog.querySelector("h1").textContent = player1.name;
    dialog.querySelector("h1").textContent = "Player1";
    populateGameBoard(DOMBoard);
    // for (let i = 0; i < 10; i++) {
    //     for (let j = 0; j < 10; j++) { 
    //         let obj = player1.gameboard.board[i][j];
    //         const div = DOMBoard.querySelector(`div.coor-${i+1}${j+1}`);
            
    //         if (obj.shipReference && !obj.hit) {
    //             div.style.backgroundColor = "rgb(100, 157, 204)"; 
    //         }
    //     }
    // }
    continueBtn.addEventListener("click", () => {
        // randomizeShipPlacements(player2);
        // dialog.querySelector("h1").textContent = player2.name;
        dialog.querySelector("h1").textContent = "Player2";
        populateGameBoard(DOMBoard);
        // for (let i = 0; i < 10; i++) {
        //     for (let j = 0; j < 10; j++) { 
        //         let obj = player2.gameboard.board[i][j];
        //         const div = DOMBoard.querySelector(`div.coor-${i+1}${j+1}`);
                
        //         if (obj.shipReference && !obj.hit) {
        //             div.style.backgroundColor = "rgb(100, 157, 204)"; 
        //         }
        //     }
        // }

        continueBtn.addEventListener("click", () => {
            dialog.close()
            // startGame1V1(realPlayerBoard, computerPlayerBoard, currPlayerP, player1H1, player2H1);
            continueBtn.remove();
        });
    });              
}


export {populateGameBoard, resetGame, startGame1VC, startGame1V1, getPlacementsFromModal};