class Ship {
    constructor(lengthOfShip = 2, numberOfHits = 0, isSunk = false) {
        this.length = lengthOfShip; // length of ship
        this.numOfHits = numberOfHits; // number of times a ship has been hit
        this.hasBeenSunk = isSunk; // whether or not a ship is sunk
    }

    // Increase number of hits in a ship instance by 1
    hit() {
        this.numOfHits++;
    }

    // Calculates whether a ship is considered sunk based on its length and the number of hits it has received
    isSunk() {
        this.hasBeenSunk = this.numOfHits === this.length;
        return this.hasBeenSunk;
    }
}

class Gameboard {
    constructor() {
        // Initial board setup
        this.board = []
        for (let i = 0; i < 10; i++) {
            let row = []
            for (let j = 0; j < 10; j++) {
                row.push({visited: false, shipReference: null, hit: false}); // hit parameter is solely for the prescence of a ship
            }
            this.board.push(row);
        }

        // All ships available for a player's board
        this.ships = {
            carrier: new Ship(5),
            battleship: new Ship(4),
            cruiser: new Ship(3),
            submarine: new Ship(3),
            destroyer: new Ship(2)
        };
    }

    /**
     * 
     * @param {string} ship 
     * @param {num} r1 from  0 to 9 (left if horizontal or top if vertical)
     * @param {num} c1 also from 0 to 9 but respectively representing 'A' to 'J' (left if horizontal or top if vertical)
     * @param {num} r2 from  0 to 9 (right if horizontal or bottom if vertical)
     * @param {num} c2 also from 0 to 9 but respectively representing 'A' to 'J' (right if horizontal or bottom if vertical)
     */
    placeShipOnCoordinates(ship, r1, c1, r2, c2) {
        // Coordinate validation is not necessary for this situation

        if (!Object.keys(this.ships).includes(ship)) throw Error("Invalid ship name entered!");

        // Check if the range of coordinates has a visited node (ie. a part or whole ship has been placed there);
        if (r1 == r2) {
            if ((c1 < 0 && c1 > 9 ||
                c2 < 0 && c2 > 9) &&
                (c2-c1 != this.ships[ship].length - 1)
            ) throw RangeError("Invalid coordinates! Out of range!");
            for (let i = 0; i < this.ships[ship].length; i++) {
                if (this.board[r1+i][c1].visited) throw Error('A ship has already been placed in the range of the given coordinates');
            }
        }
        if (c1 == c2) {
            if ((r1 < 0 && r1 > 9 ||
                r2 < 0 && r2 > 9) &&
                (r2-r1 != this.ships[ship].length - 1)
            ) throw RangeError("Invalid coordinates! Out of range!");
            for (let i = 0; i < this.ships[ship].length; i++) {
                if (this.board[r1][c1+i].visited) throw Error('A ship has already been placed in the range of the given coordinates');
            }
        }

        // Main placement implementation
        // Vertical placement
        if (c1 == c2) {
            for (let i = 0; i < this.ships[ship].length; i++) {
                let node = this.board[r1+i][c1];
                node.shipReference = this.ships[ship];
                node.visited = true;
            }
        } // Horizontal placement 
        else if (r1 == r2) {
            for (let i = 0; i < this.ships[ship].length; i++) {
                let node = this.board[r1][c1+i];
                node.shipReference = this.ships[ship];
                node.visited = true;
            }
        } else {
            throw Error("A ship cannot be placed diagonally... only horizontanly or vertically");
        }
    }

    receiveAttack(row, col) {
        let target = this.board[row][col];
        if (!target.visited) {
            target.visited = true;
        } else if (target.visited && target.shipReference && !target.hit) { // Ship has been hit
            target.shipReference.hit();
            target.shipReference.isSunk();
            target.hit = true;
        } else if (target.visited && !target.shipReference) { // Missed shot
            return;
        }
    }

    allShipsAreSunk() {
        for (const ship in this.ships) {
            if (!this.ships[ship].isSunk()) return false;
        }
        return true;
    }
 
}

class Player {
    constructor(name, type) {
        this.name = name;
        this.type = type; // 2 types: 'real' or 'computer'
        this.gameboard = new Gameboard();
    }
}

export {Ship, Gameboard, Player}