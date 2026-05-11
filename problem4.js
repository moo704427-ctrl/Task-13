/*
    Problem 4: 
        Implement slice() function. Function that takes an array 
        and perform the same thing that .slice() do.
*/

const array = [16, 6, "Mohamed", "Eslam", 2007, true];

function sliceArray(array) {
    const copyArray = [];
    for (const element of array) {
        copyArray.push(element);
    }
    return copyArray;
}

const copyArray = sliceArray(array);
console.log(copyArray);