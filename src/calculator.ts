/**
 * Calculator class that performs basic arithmetic operations
 */
export class Calculator {
  /**
   * Add two numbers
   * @param a First number
   * @param b Second number
   * @returns Sum of a and b
   */
  add(a: number, b: number): number {
    return a + b;
  }

  /**
   * Subtract two numbers
   * @param a First number
   * @param b Second number
   * @returns Difference of a and b
   */
  subtract(a: number, b: number): number {
    return a - b;
  }

  /**
   * Multiply two numbers
   * @param a First number
   * @param b Second number
   * @returns Product of a and b
   */
  multiply(a: number, b: number): number {
    return a * b;
  }

  /**
   * Divide two numbers
   * @param a Dividend
   * @param b Divisor
   * @returns Quotient of a and b
   * @throws Error if b is zero
   */
  divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error("Cannot divide by zero");
    }
    return a / b;
  }

  /**
   * Calculate the modulo of two numbers
   * @param a Dividend
   * @param b Divisor
   * @returns Remainder of a divided by b
   * @throws Error if b is zero
   */
  modulo(a: number, b: number): number {
    if (b === 0) {
      throw new Error("Cannot calculate modulo with zero");
    }
    return a % b;
  }

  /**
   * Calculate the power of a number
   * @param base Base number
   * @param exponent Exponent
   * @returns Result of base raised to the power of exponent
   */
  power(base: number, exponent: number): number {
    return Math.pow(base, exponent);
  }

  /**
   * Calculate the square root of a number
   * @param num The number
   * @returns Square root of the number
   * @throws Error if number is negative
   */
  squareRoot(num: number): number {
    if (num < 0) {
      throw new Error("Cannot calculate square root of negative number");
    }
    return Math.sqrt(num);
  }

  /**
   * Calculate the absolute value of a number
   * @param num The number
   * @returns Absolute value of the number
   */
  absolute(num: number): number {
    return Math.abs(num);
  }
}
