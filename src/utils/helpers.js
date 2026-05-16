/**
 * Utility helper functions
 */

/**
 * Greet a person
 * @param {string} name - The person's name
 * @returns {string} A greeting message
 */
function greet(name) {
  return `Hello, ${name}! Welcome to crispy-tribble 🎉`;
}

/**
 * Calculate the sum of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} The sum
 */
function calculateSum(a, b) {
  return a + b;
}

/**
 * Check if a number is even
 * @param {number} num - The number to check
 * @returns {boolean} True if even, false if odd
 */
function isEven(num) {
  return num % 2 === 0;
}

module.exports = {
  greet,
  calculateSum,
  isEven,
};
