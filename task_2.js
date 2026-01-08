/**
 * Problem 2: Count Vowels in a String
 * Write a function that counts how many vowels (a, e, i, o, u)
 * are in a given string.
 *
 * Example:
 * Input: "programming"
 * Output: 3
 */

/**
 * Steps:
 * 1. Initialize count as 0
 * 2. Initialize vowels as "aeiouAEIOU"
 * 3. Loop through the string using a for...of loop
 * 4. If the character is included in vowels, increase count
 * 5. After finishing the loop, return count
 */

function countVowels(string) {
  let count = 0;
  const vowels = "aeiouAEIOU";

  for (let character of string) {
    if (vowels.includes(character)) {
      count++;
    }
  }

  return count;
}

const result = countVowels("programming");
console.log(result);
