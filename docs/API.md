# API Documentation

## Overview
This document describes the API and utility functions available in crispy-tribble.

## Functions

### greet(name)
Greets a person by their name.

**Parameters:**
- `name` (string): The person's name

**Returns:**
- (string): A greeting message

**Example:**
```javascript
const { greet } = require('./src/utils/helpers');
const message = greet('John');
console.log(message); // "Hello, John! Welcome to crispy-tribble 🎉"
```

### calculateSum(a, b)
Calculates the sum of two numbers.

**Parameters:**
- `a` (number): First number
- `b` (number): Second number

**Returns:**
- (number): The sum of a and b

**Example:**
```javascript
const { calculateSum } = require('./src/utils/helpers');
const result = calculateSum(5, 10);
console.log(result); // 15
```

### isEven(num)
Checks if a number is even.

**Parameters:**
- `num` (number): The number to check

**Returns:**
- (boolean): True if the number is even, false otherwise

**Example:**
```javascript
const { isEven } = require('./src/utils/helpers');
console.log(isEven(4));  // true
console.log(isEven(7));  // false
```

## Configuration

Configuration is managed through environment variables in the `.env` file:

```env
NODE_ENV=development
DEBUG=true
PORT=3000
API_URL=http://localhost:3000
LOG_LEVEL=info
```
