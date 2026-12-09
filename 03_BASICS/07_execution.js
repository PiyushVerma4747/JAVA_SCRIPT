// EXECUTION EXECUTION  CONTEXT AND CAL STACK
// Two phases of Execution Context

// Phase 1: Memory Creation Phase
// Memory is allocated for variables and functions.
// var variables are initialized with undefined.
// Function declarations are stored with their definitions.
// let and const remain uninitialized until their declarations are evaluated.

// Phase 2: Execution Phase
// Code executes line by line.
// Variables receive their assigned values.
// Functions execute when called.

// 2. Call Stack
// Call Stack is a mechanism JavaScript uses to manage function execution.
// It follows LIFO (Last In, First Out).
// Example:
function one() {
    console.log("One");
    two();
}

function two() {
    console.log("Two");
    three();
}

function three() {
    console.log("Three");
}

one();

// HOW THE CALL STACK WORKS 

// Step 1: Global Execution Context
// global
// Step 2: one() called
// one()
// Global
// Step 3: two() called
// two()
// one()
// Global
// Step 4: three() called
// three()
// two()
// one()
// Global

// OUTPUT
//One
//Two
//Three