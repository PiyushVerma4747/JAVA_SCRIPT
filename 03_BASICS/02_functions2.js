// functions 2

// function calculateCartPrice(num1){
//     return num1
// }
// console.log(calculateCartPrice(200)) // 200 
// console.log(calculateCartPrice(200, 400, 500, 2000)) // 200

// function calculateCartPrice(...num1){ // ... this is " rest " operator 
//     return num1
// }
// console.log(calculateCartPrice(200)) // [200]
// console.log(calculateCartPrice(200, 400, 500, 2000)) // [200 ,400 ,500 , 2000]

// function calculateCartPrice(val1,val2,...num1){  
//     console.log(val1) // 200
//     console.log(val2) // 400
//     console.log(num1) // [500 ,2000] num1 collects rest remaining arguments into an array 
//     console.log(num1[0]) // 500
//     return num1
// }
// console.log(calculateCartPrice(200, 400, 500, 2000)) // [500 ,2000]

// const user = {
//     username: "hitesh",
//     prices: 199
// }

// function handleObject(anyobject){
//     console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
// }

// //handleObject(user) // Username is hitesh and price is undefined ==> due to price and prices 

// handleObject({
//     username: "sam",
//     price: 399
// }) // Username is sam and price is 399

const myNewArray = [200, 600, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}

console.log(returnSecondValue(myNewArray)); // 600
console.log(returnSecondValue([200, 400, 500, 1000])); // 400