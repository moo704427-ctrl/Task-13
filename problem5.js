/*
    Problem 5: 
        Create a function that takes an array of arrays with numbers. 
        Return a new single array with the largest numbers of each. 

        Example 1: 
            Input: [[1, 2, 3, 4], [45, 73, 12], [13, 13, 10]] 
            Output: [4, 73, 13] 
*/

const array = [[1, 2, 3, 4], [45, 73, 12], [13, 13, 10]];
function largestOfAll(arrayOfArrays) {
    const arrayOfLargestNumbers = [];
    for (const arr of arrayOfArrays) {
        let largestNumber = Math.max(...arr);
        arrayOfLargestNumbers.push(largestNumber);
    }
    return arrayOfLargestNumbers;
}

const arrayOfLargestNumbers = largestOfAll(array);
console.log(arrayOfLargestNumbers);