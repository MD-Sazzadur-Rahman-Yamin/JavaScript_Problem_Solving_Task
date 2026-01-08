/**
 * Problem 9: Find the Factorial of a Number
 * Write a function that calculates the factorial of a number using a loop.
 *
 * Example:
 * Input: 5
 * Output: 120
 */

// A factorial (denoted by !) is the product of all positive whole numbers from a given number down to 1.
// 5! = 5×4×3×2×1 = 120
// 4! = 4×3×2×1 = 24
// 3! = 4×3×2×1 = 6

/**
 * Steps:
 * 1. Initialize a variable (factorial) to 1
 * 2. Loop from 1 to the given number
 * 3. Multiply factorial by each number in the loop
 * 4. Return the factorial
 */

function factorial(number) {
  if (number < 0) return undefined;
  let factorial = 1;

  for (let i = 1; i <= number; i++) {
    factorial = factorial * i;
  }

  return factorial;
}

const result = factorial(3);
console.log(result);
