// Scope Level and Mini Hoisting
// learn closues from js english

// function one(){
//     const username = "hitesh"

//     function two(){
//         const website = "youtube"
//         console.log(username);
//     }
//     //  console.log(website)
//      two()
// }
// one() // agar one() ko call na kare to two execute nhi hoga 

// if (true) {
//     const username = "hitesh"
//     if (username === "hitesh") {
//         const website = " youtube"
//         console.log(username + website);
//     }
//     // console.log(website); // err
// }
// //console.log(username); // err


// ++++++++++++++++++ interesting ++++++++++++++++++
// Hoisting


// Function Declaration
// console.log(addone(5)) // 6
// function addone(num){
//     return num + 1
// }

// Function Expression => here you cannot call function before definition
//addTwo(5) // give err
// const addTwo = function(num){
//     return num + 2
// }
// addTwo(5) // no err no output 