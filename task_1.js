/**
 * Problem 1: Reverse a String
 * Write a function that takes a string and returns it reversed.
 *
 * Example:
 * Input: "hello"
 * Output: "olleh"
 */

/**
 * split(""): Divides a string into an array of characters
 * reverse(): Reverses the order of the elements in an array
 * join(""): Combines all elements into a single string
 */

function reverseString(string) {
  return string.split("").reverse().join("");
}

const output = reverseString("hello");
console.log(output);
