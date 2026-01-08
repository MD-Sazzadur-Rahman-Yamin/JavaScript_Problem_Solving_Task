/**
 * Problem 7: Find Even Numbers in an Array
 * Write a function that returns all even numbers from a given array.
 *
 * Example:
 * Input: [1, 2, 3, 4, 5, 6]
 * Output: [2, 4, 6]
 */

/**
 * Steps:
 * 1. Create a new array to store even numbers
 * 2. Loop through each number in the input array
 * 3. Check if the number is divisible by 2 (even)
 * 4. If even, add it to the new array
 * 5. Return the array of even numbers
 */

function findEvenNum(array) {
  let evenNumbers = [];

  for (let number of array) {
    if (number % 2 === 0) {
      evenNumbers.push(number);
    }
  }

  return evenNumbers;
}

const result = findEvenNum([1, 2, 3, 4, 5, 6]);
console.log(result);
