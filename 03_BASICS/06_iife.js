// Immediately Invoked Function Expressions (IIFE)
// study reason and use of iife
// global scope k pollution ko hatane k liye and function ko immediately invoke karne k liye

// function chai(){
//     console.log(`DB CONNECTED`);
// }
// chai()

// (function chai(){
//     // named IIFE
//     console.log(`DB CONNECTED`);
// })(); // here this semicolon is necessary to stop the context bcs immediately invoke function ko pta nhi hota ki kaha context ko rokna hai 
// SYNTAX => ()() first parenthesis for function and second parenthesis is for function execution

// ( () => {
//     console.log(`DB CONNECTED TWO`);
// } )();

( (name) => {
    console.log(`DB CONNECTED TO ${name}`);
} )('hitesh')