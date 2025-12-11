// document.getelementbyId("count-el").innerText = 5 
//let count = 7  
//console.log(count)


//let myAge = 25 
//console.log(myAge)

// let firstBatch = 5
// let secondBatch = 10 

// let count = firstBatch + secondBatch 
// console.log(count)

// let myAge = 23 
// let humanDogRatio = 7 

// let myDogAge = myAge * humanDogRatio
// console.log(myDogAge)

// let count = 5 
// count = count + 1 
// console.log(count) 

// let bonuspoints = 50 
// console.log(bonuspoints)

// bonuspoints = bonuspoints + 50 
// console.log(bonuspoints)

// bonuspoints = bonuspoints - 75
// console.log(bonuspoints)

// bonuspoints = bonuspoints + 45
// console.log(bonuspoints) 

// function countdown() {
//     console.log(5)
//     console.log(4)
//     console.log(3)
//     console.log(2)
//     console.log(1)
// }
// countdown()

// function amira() { 
//     console.log(42)
// }

// amira()

// let lap1 = 32
// let lap2 = 33
// let lap3 = 36 

// function sum() {
//     console.log(lap1 + lap2 + lap3) 
// }

//  sum()

// let lapscompleted = 0
//  function incrementlap () {
//     lapscompleted = lapscompleted + 1 


//  }
//   incrementlap()
//   incrementlap()
//   incrementlap()

// console.log(lapscompleted)

//  let count = 0 

// function increment () {
//     count = count + 1 
//     console.log(count)
// } 
// let count = 0

// function increment() {
//     count = count + 1
//     console.log(count)
// }

// let countEl = document.getElementById("count-el") 
//  console.log(countEl)

// let count = 0 
// function increment () {
// count = count + 1 
// countEl.innerText = count 
// console.log(count)
// }

//  document.getElementById.innerText 
// let countEl = document.getElementById("count-el")
// let count = 0
 
// function increment (){
// count = count + 1 
//   countEl.innerText = count 
//   console.log(count)
// }
 

// function save () {
//     console.log(count)
// }


// let username = "per"
 
// let message = "you have 3 new notifications"

// let messageToUser = message + ", " + username
// console.log(messageToUser)

// let name = "Aisha"
// let greeting = "hi my name is"

// let myGreeting = greeting + ",  " + name
// console.log(myGreeting)

  
// let welcomeEl = document.getElementById("welcome-el")

// let name = "Aisha" 
// let greeting = "welcome back "

// welcomeEl.innerText = greeting + name 
// welcomeEl.innerText = welcomeEl.innerText + "hehe"

let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el") 
 console.log(countEl)
 //This one says let the count be = o
let count = 0 

function increment () {
    // This one says you are to count the previous plus 1
 count += 1 
 countEl.textContent = count 
console.log(count)
}
 
function save (){
    let countStr  = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}


 


