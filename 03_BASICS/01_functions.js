// FUNCTIONS 

function sayMyName(){
    console.log("H");
    console.log("I");
    console.log("T");
    console.log("E");
    console.log("S");
    console.log("H");
}

// sayMyName  // FUNCTION REFERENCE
//sayMyName () // REFERENCE WITH EXECUTION

// function addTwoNumber(number1 , number2) {
//     console.log(number1 + number2)
// }
// addTwoNumber(3,4) // 7
// addTwoNumber(3,"4") // 34
// addTwoNumber(3,"a") // 3a
// addTwoNumber(3,null) // 3
// so checking of number is needed
// const result = addTwoNumber(3,5) // 8
// console.log("Result : ", result) // undefined


// function addTwoNumber(number1 , number2) {
//     let result = number1 + number2
//     return result
//     //console.log("Result : ", result) // not work bcz return k baad function end ho jata hai ek tarah se 
// }
// const result = addTwoNumber(3,5) // 8
// console.log("Result : ", result)


function loginUserMessage(username = "sam"){
    // if(!username){
    //     // console.log("PLease enter a username");
    //     return
    // }
    return `${username} just logged in`
}

console.log(loginUserMessage("hitesh"))
console.log(loginUserMessage("")) // undefined if statement k saath without if statement = >    just logged in 
console.log(loginUserMessage()) // if default arg not provided result would be => undefined just logged in 