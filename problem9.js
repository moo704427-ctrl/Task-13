/*
    Problem 9: 
        Create a function that takes an array and a character that 
        returns the first and the last index of this character. 

        Example 1: 
            Input: [‘h’, ‘e’, ‘l’, ‘l’, ‘o’]     ‘L’ 
            Output: [2, 3] 

        Example 2: 
            Input: [‘c’,’i’,’r’,’c’,’u’,’m’,’l’,’o’,’c’,’u’,’t’,’i’,’o’,’n’,‘n’,‘n’]     ‘c’ 
            Output: [0, 8]
*/

const arrayOfChars = ['c', 'e', 'l', 'c', 'o'];
let char = prompt("Enter a character: ");

function getIndexOfChar(arrayOfChars, char) {
    const lowerChar = char.toLowerCase();
    const indexOfChar = [];

    if (arrayOfChars.indexOf(lowerChar) >= 0) {
        indexOfChar.push(arrayOfChars.indexOf(lowerChar));
    } else {
        return "Not Found";
    }

    if (arrayOfChars.lastIndexOf(lowerChar) >= 0) {
        indexOfChar.push(arrayOfChars.lastIndexOf(lowerChar));
    }

    return indexOfChar;
}

const indexOfChar = getIndexOfChar(arrayOfChars, char);
console.log(indexOfChar);