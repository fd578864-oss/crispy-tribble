/**
 * Main entry point for crispy-tribble
 * @author fd578864-oss
 * @version 1.0.0
 */

const config = require('./config');
const { greet, calculateSum } = require('./utils/helpers');

console.log('🚀 Starting crispy-tribble...');
console.log(`📝 Environment: ${config.environment}`);
console.log(`🔧 Debug mode: ${config.debug}`);

// Example usage
const message = greet('Developer');
console.log(message);

const result = calculateSum(5, 10);
console.log(`Sum of 5 + 10 = ${result}`);

console.log('✅ Application running successfully!');
