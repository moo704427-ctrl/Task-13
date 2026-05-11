/*
    Problem 2:
        Create a program that takes an array count how many positive numbers, 
        negative numbers, even numbers and odd numbers (By same order as 
        written) (0 is not counted as positive or negative but it’s counted as an even number). 
*/

const nums = [5, 7, -2, 0, 4, -8, -3, 6];
const userNumber = {
    positive: 0,
    negative: 0,
    even: 0,
    odd: 0
};

function getPostiveAndNegative(num) {
    if (num > 0) {
        userNumber.positive++;
    } else if (num < 0) {
        userNumber.negative++;
    }
}

function getEvenAndOdd(num) {
    if (num % 2 === 0) {
        userNumber.even++;
    } else {
        userNumber.odd++;
    }
}

function fokElrkm() {
    nums.forEach((num) => {
        getPostiveAndNegative(num);
        getEvenAndOdd(num);
    });
    console.log(userNumber);
}
fokElrkm();