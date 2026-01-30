# CLI Calculator Application

A command-line calculator application built with TypeScript. This project demonstrates a clean code structure with proper TypeScript typing, error handling, and an interactive CLI interface.

## Features

- **Basic Arithmetic Operations**: Addition, subtraction, multiplication, division
- **Advanced Operations**: Modulo, power, square root, absolute value
- **Error Handling**: Validates input and handles edge cases (e.g., division by zero)
- **User-Friendly CLI**: Interactive menu-driven interface with clear prompts
- **Clean Code Structure**: Separated concerns with Calculator class and CLI class

## Project Structure

```
TypeScript1st/
├── src/
│   ├── calculator.ts    # Calculator class with all operations
│   └── index.ts         # CLI interface and main entry point
├── dist/                # Compiled JavaScript output
├── package.json         # Project dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── README.md            # This file
```

## Installation

1. Navigate to the project directory:
   ```bash
   cd c:\Users\hadi\Desktop\hadi\TypeScript1st
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development Mode (with ts-node)
```bash
npm run dev
```

### Production Mode
1. Build the project:
   ```bash
   npm run build
   ```

2. Run the compiled code:
   ```bash
   npm start
   ```

## Available Operations

- **1. Add (+)** - Add two numbers
- **2. Subtract (-)** - Subtract two numbers
- **3. Multiply (*)** - Multiply two numbers
- **4. Divide (/)** - Divide two numbers
- **5. Modulo (%)** - Get remainder of division
- **6. Power (^)** - Raise a number to a power
- **7. Square Root (√)** - Calculate square root
- **8. Absolute Value (|x|)** - Get absolute value
- **9. Exit** - Close the application

## Project Files

### [src/calculator.ts](src/calculator.ts)
Contains the `Calculator` class with methods for all arithmetic operations:
- `add(a, b)` - Addition
- `subtract(a, b)` - Subtraction
- `multiply(a, b)` - Multiplication
- `divide(a, b)` - Division with zero-check
- `modulo(a, b)` - Modulo operation
- `power(base, exponent)` - Power calculation
- `squareRoot(num)` - Square root with validation
- `absolute(num)` - Absolute value

### [src/index.ts](src/index.ts)
Contains the `CalculatorCLI` class that provides:
- Interactive menu display
- User input handling
- Operation processing
- Error display and handling

## Example Usage

```
╔════════════════════════════════════════╗
║        CLI CALCULATOR APPLICATION      ║
╚════════════════════════════════════════╝

Available Operations:
  1. Add (+)
  2. Subtract (-)
  3. Multiply (*)
  4. Divide (/)
  5. Modulo (%)
  6. Power (^)
  7. Square Root (√)
  8. Absolute Value (|x|)
  9. Exit

Enter your choice (1-9): 1
Enter first number: 10
Enter second number: 5

✓ Result: 10 + 5 = 15
```

## Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm run start` - Run the compiled application
- `npm run dev` - Run in development mode using ts-node
- `npm run clean` - Remove dist folder

## Requirements

- Node.js (v14 or higher)
- npm (v6 or higher)

## License

MIT
