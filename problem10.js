/*
    Problem 10: 
        Function gets an array and a number check if this number can be 
        obtained by adding some consecutive elements in this array. 

        Example 1: 

            Input: [1, 2, 3, 4, 5] 7 
            Output: True    → (3 + 4 = 7) 
        
        Example 2: 
            Input: [1, 2, 3, 4, 5] 10 
            Output: True    → (1 + 2 + 3 + 4 = 10)
*/

const nums = [1, 2, 3, 4, 5];
let num = +prompt("Enter a number");

function hasNumObtainedByAdding(nums, num) {
    for (let i = 0; i < nums.length; i++) {
        let sum = 0;

        for (let j = i; j < nums.length; j++) {
            sum += nums[j];

            if (sum === num) {
                return true;
            }
        }
    }

    return false;
}
const hasTheNumObtainedByAdding = hasNumObtainedByAdding(nums, num);
console.log(hasTheNumObtainedByAdding);