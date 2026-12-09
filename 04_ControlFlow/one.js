// if
// if (2=="2") console.log("Executed") // executed
// else  console.log("Not Executed")

// if (2==="2") console.log("Executed")
// else  console.log("Not Executed") // not executed

// const isUserloggedIn = true
// const temperature = 41

// if ( temperature === 40 ){
//     console.log("less than 50");
// } else {
//     console.log("temperature is greater than 50");
// }

// console.log("Execute");
// <, >, <=, >=, ==, !=, ===, !==


// SCOPE
// const score = 200
// if (score > 100) {
//     let power = "fly"
//     console.log(`User power: ${power}`)
// }
//console.log(`User power: ${power}`) // it gives error bercause power is not in scope . 


// SHORTHAND CODE ==> It has implicit scope and this code is not good as readable purpose and not recommended
// const balance = 1000
// if (balance > 500) console.log("test"),console.log("test2");


// IF-ELSE LADDER
// if (balance < 500) {
//     console.log("less than 500");
// } else if (balance < 750) {
//     console.log("less than 750");
// } else if (balance < 900) {
//     console.log("less than 900");
// } else {
//     console.log("less than 1200");
// }


// MULTIPLE CONDITION CHECK
// const userLoggedIn = true
// const debitCard = true
// const loggedInFromGoogle = false
// const loggedInFromEmail = true

// if (userLoggedIn && debitCard && 2==3) {
//     console.log("Allow to buy course");
// }
// if (loggedInFromGoogle || loggedInFromEmail) {
//     console.log("User logged in");
// }

// IN FUTURE BY USING THIS WE PERFORM CONDITIONAL RENDERING 