/*
    Problem 3:
        Create a function that take array as an input this array may contains 
        numbers or strings return the array contains only integers. 

        Example 1: 
            Input: [1, NaN, 2, ‘a’, ‘aba’] 
            Output: [1, 2] 

        Example 2: 
            Input: [‘Ahmed’, 12, ‘Mohamed’, 34, ‘Mahmoud’, 12, 54] 
            Output: [12, 34, 12, 54] 
*/

const arr = [1, NaN, 2, "a", "aba"];

function getOnlyInteger() {
    let arrayOfIntegar = arr.filter((element) => {
        return Number.isInteger(element);
    });
    console.log(arrayOfIntegar);
}
getOnlyInteger();