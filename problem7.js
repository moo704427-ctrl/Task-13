/*
    Problem 7:
        Function takes a string consisting of 4 characters determine if S consists of 
        exactly two kinds of characters. Check if the string has exactly two 
        different characters in which each of them appear two times in the string. 
        
        Example 1: 
            Input: ASSA 
            Output: True 

        Example 2: 
            Input: STTO 
            Output: False 

        Example 3: 
            Input: FFEE 
            Output: True
*/

let string = prompt("Please enter text: ");

function hasTwoPairs(string) {
    const counts = {};
    let upperString = string.toUpperCase();
    for (const char of upperString) {
        if (Object.hasOwn(counts, char)) {
            counts[char]++;
        } else {
            counts[char] = 1;
        }
    }
    console.log(counts);
    return Object.keys(counts).length === 2 && Object.values(counts).every(element => element === 2);
}

const isTheStringConsistingOfTwoChar = hasTwoPairs(string);
console.log(isTheStringConsistingOfTwoChar);