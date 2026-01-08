/**
 * Problem 8: Capitalize First Letter of Each Word
 * Write a function that capitalizes the first letter of each word in a string.
 *
 * Example:
 * Input: "hello world"
 * Output: "Hello World"
 */

/**
 * Steps:
 * 1. Split the string into an array of words
 * 2. Loop through each word
 * 3. Capitalize the first letter and combine with the rest of the word
 * 4. Join the words back into a single string
 * 5. Return the capitalized string
 */

function capitalizeWords(sentence) {
  let words = sentence.split(" ");

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > 0) {
      words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
  }

  const capitalizedWords = words.join(" ");
  return capitalizedWords;
}

const result = capitalizeWords("hello i am yamin. how are you?");
console.log(result);
