import { Gameboard, Ship } from "./classes.js";

describe("Test Ship instance methods", () => {
    const testShip = new Ship(5);

    test("Test isSunk method", () => {
        expect(testShip.isSunk()).toBeFalsy();
    });

    test("Test hit method", () => {
        for (let i = 0; i < 5; i++) testShip.hit();
        expect(testShip.isSunk()).toBeTruthy();
    });
});

describe("Test Gameboard instance methods", () => {
    // currently testing only expected functionality
    const gameboard = new Gameboard();

    test("Test placeShipOnCoordinates method", () => {
        gameboard.placeShipOnCoordinates("cruiser", 0, 0, 0, 2);
        expect(gameboard.board[0].slice(0, 2).reduce( (flag, curr) => flag && curr.visited, true)).toBeTruthy();
        expect(gameboard.board[0].slice(3).reduce( (flag, curr) => flag && curr.visited, true)).toBeFalsy();
    });

    test("Test receiveAttack method", () => {
        gameboard.receiveAttack(0, 0); // Target a ship
        expect(gameboard.board[0][0].visited).toBeTruthy();
        gameboard.receiveAttack(0, 0); // Target an already hit spot
        expect(gameboard.board[0][0].visited).toBeTruthy();

        expect(gameboard.board[0][7].visited).toBeFalsy();
        gameboard.receiveAttack(0, 7); // Miss a spot 
        expect(gameboard.board[0][7].visited).toBeTruthy();
    });

    test("Test allShipsAreSunk method", () => {
        expect(gameboard.allShipsAreSunk()).toBeFalsy();

        for (let i = 0; i < 3; i++) gameboard.receiveAttack(0, i);
        gameboard.placeShipOnCoordinates("carrier", 1, 0, 1, 4);
        for (let i = 0; i < 5; i++) gameboard.receiveAttack(1, i);
        gameboard.placeShipOnCoordinates("battleship", 2, 0, 2, 3);
        for (let i = 0; i < 4; i++) gameboard.receiveAttack(2, i);
        gameboard.placeShipOnCoordinates("submarine", 3, 0, 3, 2);
        for (let i = 0; i < 3; i++) gameboard.receiveAttack(3, i);
        gameboard.placeShipOnCoordinates("destroyer", 4, 0, 4, 1);
        for (let i = 0; i < 2; i++) gameboard.receiveAttack(4, i);  

        expect(gameboard.allShipsAreSunk()).toBeTruthy();

    });

})