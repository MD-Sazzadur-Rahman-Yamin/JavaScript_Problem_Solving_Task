/**
 * Problem 6: Sum of All Numbers in an Array
 * Write a function that returns the sum of all numbers in an array.
 *
 * Example:
 * Input: [1, 2, 3, 4]
 * Output: 10
 */

/**
 * Steps:
 * 1. Initialize a variable to store the sum (sum = 0)
 * 2. Loop through each number in the array
 * 3. Add each number to the sum
 * 4. Return the sum
 */

function sumArray(array) {
  let sum = 0;

  for (let number of array) {
    sum += number;
  }

  return sum;
}

const result = sumArray([1, 2, 3, 4]);
console.log(result);