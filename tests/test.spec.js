/**
 * Unit tests for crispy-tribble
 */

const { greet, calculateSum, isEven } = require('../src/utils/helpers');

describe('Helper Functions', () => {
  describe('greet', () => {
    it('should return a greeting message', () => {
      const result = greet('Alice');
      expect(result).toContain('Hello, Alice');
    });
  });

  describe('calculateSum', () => {
    it('should return the sum of two numbers', () => {
      const result = calculateSum(5, 10);
      expect(result).toBe(15);
    });

    it('should handle negative numbers', () => {
      const result = calculateSum(-5, 10);
      expect(result).toBe(5);
    });
  });

  describe('isEven', () => {
    it('should return true for even numbers', () => {
      expect(isEven(4)).toBe(true);
      expect(isEven(10)).toBe(true);
    });

    it('should return false for odd numbers', () => {
      expect(isEven(3)).toBe(false);
      expect(isEven(7)).toBe(false);
    });
  });
});
