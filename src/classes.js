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

export {Ship}