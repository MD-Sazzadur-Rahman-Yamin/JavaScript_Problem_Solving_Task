/**
 * Problem 4: Find the Maximum Number
 * Write a function that takes an array of numbers and returns the largest number.
 *
 * Example:
 * Input: [5, 1, 9, 3]
 * Output: 9
 */

/**
 * Steps:
 * 1. Assume the first element is the largest (maxNum)
 * 2. Loop through each number in the array
 * 3. If the current number is greater than maxNum, update maxNum
 * 4. Return maxNum
 */

function findMaxNum(array) {
  let maxNum = array[0];

  for (let index in array) {
    if (array[index] > maxNum) {
      maxNum = array[index];
    }
  }

  return maxNum;
}

const result = findMaxNum([5, 1, 9, 3]);
console.log(result);