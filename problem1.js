/*
    Problem 1:
        Function that takes a number and return the left most digit of it. 

        Example 1: 
            Input: 432 
            Output: 4 

        Example 2: 
            Input: 12 
            Output: 1
*/

let num = prompt("Enter your number: ");

function getLeftDigit(num) {
    return Number(num[0]);
}
const mostLeftNumber = getLeftDigit(num);
console.log(mostLeftNumber);