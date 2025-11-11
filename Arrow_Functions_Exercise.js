// arrow-functions-exercise.js

// Galactic Exploration Team - Arrow Functions Practice

// TASK 1: No Parameters: Activate Hyperdrive
// Write an arrow function named activateHyperdrive with no parameters
// that prints "Hyperdrive activated!" to the console, then call it.

const activateHyperdrive = () => {
    console.log("Hyperdrive activated!");
};

activateHyperdrive();


// TASK 2: Implicit Return: Scan for Lifeforms
// Create an arrow function named scanForLife that implicitly returns
// "No lifeforms detected" without using curly braces.
// Print the result of calling scanForLife.

const scanForLife = () => "No lifeforms detected";

console.log(scanForLife());


// TASK 3: Implicit Return with Objects: Log Coordinates
// Write an arrow function named currentCoordinates that implicitly
// returns an object with x, y, and z properties.
// Then log the returned object.

const currentCoordinates = () => ({
    x: 42,
    y: 9001,
    z: -7
});

console.log(currentCoordinates());


// TASK 4: Understanding this: Message from Home Base
// Inside an object named spacecraft, create a method named receiveMessage
// using arrow function syntax. It should log
// "Message received: " followed by the message passed in.
// Call spacecraft.receiveMessage to test it.

const spacecraft = {
    name: "Galactic Explorer",

    // Arrow function method (for demonstration)
    receiveMessage: (message) => {
        console.log("Message received: " + message);

        // Note on `this`:
        // Arrow functions do not create their own `this`.
        // Instead, they use `this` from the surrounding (lexical) scope.
        // That means inside this arrow function, `this` is NOT bound
        // to the spacecraft object as it would be with a regular function method.
        // If we log `this` here, it will refer to the outer scope
        // (e.g., global or module), not `spacecraft`.
        // This is why arrow functions are generally NOT recommended
        // for object methods when you need to use `this`.
        // This behavior is described in MDN and modern JS docs.
    }
};

spacecraft.receiveMessage("All systems nominal.");
