/**
 * Problem 10: PingPong Challenge
 *
 * Write a function that prints numbers from 1 to 20 with the following rules:
 * - Multiples of 3: print "Ping"
 * - Multiples of 5: print "Pong"
 * - Multiples of both 3 and 5: print "PingPong"
 * - Otherwise, print the number itself
 */

/**
 * Steps:
 * 1. Loop through numbers from 1 to 20
 * 2. Check if the number is divisible by both 3 and 5 (number % 15 === 0)
 * 3. If divisible by both, print "PingPong"
 * 4. Else if divisible by 3, print "Ping"
 * 5. Else if divisible by 5, print "Pong"
 * 6. Otherwise, print the number
 */

function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 15 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

pingPong();
