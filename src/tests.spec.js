import { Ship } from "./classes.js";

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