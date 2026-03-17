let num1 = 9
let num2 = 5
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2
let sumEl = document.getElementById("sum-el")

function Add(){
    let result = num1 + num2
     sumEl.textContent ="Sum: " +  result
}
function Subtract(){
    let result = num1 - num2 
    sumEl.textContent ="Difference: " + result}
function Divide(){
    let result = num1 / num2
    sumEl.textContent ="division: " + result
}
function Multiplcation(){
    let result =  num1 * num2
    sumEl.textContent ="Multiplicaiton: " + result
}