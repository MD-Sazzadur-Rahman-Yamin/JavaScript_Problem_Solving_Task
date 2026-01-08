/**
 * Problem 3: Check for Palindrome
 * Write a function that checks if a string is a palindrome
 * (reads the same forwards and backwards).
 *
 * Example:
 * Input: "madam"
 * Output: true
 * Input: "hello"
 * Output: false
 */

// Palindrome: A word, phrase, or sequence that reads the same
// forwards and backwards.

/**
 * Steps:
 * 1. Convert the string to lowercase for accuracy
 * 2. Reverse the string
 * 3. If the reversed string is equal to the original string, return true
 * 4. Otherwise, return false
 */

function isPalindrome(string) {
  const cleanedString = string.toLowerCase();
  const reversedString = cleanedString.split("").reverse().join("");

  if (reversedString === cleanedString) {
    return true;
  } else {
    return false;
  }
}

const result = isPalindrome("Madam");
// const result = isPalindrome("hello");
console.log(result);
