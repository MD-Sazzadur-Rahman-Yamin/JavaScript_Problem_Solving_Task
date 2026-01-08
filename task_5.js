/**
 * Problem 5: Remove Duplicates from an Array
 * Write a function that removes all duplicate numbers from an array.
 * 
 * Example:
 * Input: [1, 2, 2, 3, 4, 4]
 * Output: [1, 2, 3, 4]
 */

/**
 * Steps:
 * 1. Create a new array to store unique numbers
 * 2. Loop through each number in the input array
 * 3. If the number is not already in the new array, add it
 * 4. Return the new array

 */

function removeDuplicates(array) {
  let uniqueArray = [];

  for (let number of array) {
    if (!uniqueArray.includes(number)) {
      uniqueArray.push(number);
    }
  }

  return uniqueArray;
}

const result = removeDuplicates([1, 2, 2, 3, 4, 4]);
console.log(result);
