/*
    Problem 6:
        Given a string S. Print the origin string if it’s not too long otherwise, print special abbreviation. 
        Note: The string is called too long, if its length is strictly more than 10 
        characters. If the string is too long then you have to print the string in the 

        following manner: 
            •  Print the first character in the string. 
            •  Print number of characters between the first and the last characters 
            •  Print the last character in the string 
        
        Example 1: 
            Input: word 
            Output: word 
        Example 2: 
            Input: internationalization 
            Output: i18n 
        Example 3: 
            Input: pneumonoultramicroscopicsilicovolcanoconiosis 
            Output: p43s
*/

let string = prompt("Enter the text: ");

function printString(string) {
    if (string.length > 10) {
        console.log(string[0] + (string.length - 2) + string.at(-1));
    } else {
        console.log(string);
    }
}
printString(string);