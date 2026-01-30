import * as readline from "readline";
import { Calculator } from "./calculator";

/**
 * CLI interface for the calculator
 */
class CalculatorCLI {
  private calculator: Calculator;
  private rl: readline.Interface;

  constructor() {
    this.calculator = new Calculator();
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  /**
   * Display the welcome message and menu options
   */
  private displayMenu(): void {
    console.clear();
    console.log("╔════════════════════════════════════════╗");
    console.log("║        CLI CALCULATOR APPLICATION      ║");
    console.log("╚════════════════════════════════════════╝\n");
    console.log("Available Operations:");
    console.log("  1. Add (+)");
    console.log("  2. Subtract (-)");
    console.log("  3. Multiply (*)");
    console.log("  4. Divide (/)");
    console.log("  5. Modulo (%)");
    console.log("  6. Power (^)");
    console.log("  7. Square Root (√)");
    console.log("  8. Absolute Value (|x|)");
    console.log("  9. Exit\n");
  }

  /**
   * Parse input and validate it as a number
   * @param input User input string
   * @returns Parsed number or null if invalid
   */
  private parseNumber(input: string): number | null {
    const num = parseFloat(input.trim());
    return !isNaN(num) ? num : null;
  }

  /**
   * Get a number input from user
   * @param prompt Prompt message
   * @returns Promise that resolves to the number entered
   */
  private getNumberInput(prompt: string): Promise<number> {
    return new Promise((resolve) => {
      this.rl.question(prompt, (answer: string) => {
        const num = this.parseNumber(answer);
        if (num !== null) {
          resolve(num);
        } else {
          console.log(" Invalid input. Please enter a valid number.");
          resolve(this.getNumberInput(prompt));
        }
      });
    });
  }

  /**
   * Handle binary operations (operations that need two numbers)
   * @param operation Operation name
   * @param operationFunc Function that performs the operation
   */
  private async handleBinaryOperation(
    operation: string,
    operationFunc: (a: number, b: number) => number
  ): Promise<void> {
    try {
      const num1 = await this.getNumberInput("Enter first number: ");
      const num2 = await this.getNumberInput("Enter second number: ");
      const result = operationFunc(num1, num2);
      console.log(`\n✓ Result: ${num1} ${operation} ${num2} = ${result}\n`);
    } catch (error) {
      if (error instanceof Error) {
        console.log(`\n Error: ${error.message}\n`);
      }
    }
  }

  /**
   * Handle unary operations (operations that need one number)
   * @param operation Operation name
   * @param operationFunc Function that performs the operation
   */
  private async handleUnaryOperation(
    operation: string,
    operationFunc: (a: number) => number
  ): Promise<void> {
    try {
      const num = await this.getNumberInput("Enter a number: ");
      const result = operationFunc(num);
      console.log(`\n✓ Result: ${operation}(${num}) = ${result}\n`);
    } catch (error) {
      if (error instanceof Error) {
        console.log(`\n Error: ${error.message}\n`);
      }
    }
  }

  /**
   * Process user choice and execute corresponding operation
   * @param choice User's menu choice
   */
  private async processChoice(choice: string): Promise<boolean> {
    switch (choice.trim()) {
      case "1":
        await this.handleBinaryOperation(
          "+",
          (a, b) => this.calculator.add(a, b)
        );
        break;
      case "2":
        await this.handleBinaryOperation(
          "-",
          (a, b) => this.calculator.subtract(a, b)
        );
        break;
      case "3":
        await this.handleBinaryOperation(
          "*",
          (a, b) => this.calculator.multiply(a, b)
        );
        break;
      case "4":
        await this.handleBinaryOperation(
          "/",
          (a, b) => this.calculator.divide(a, b)
        );
        break;
      case "5":
        await this.handleBinaryOperation(
          "%",
          (a, b) => this.calculator.modulo(a, b)
        );
        break;
      case "6":
        await this.handleBinaryOperation(
          "^",
          (a, b) => this.calculator.power(a, b)
        );
        break;
      case "7":
        await this.handleUnaryOperation(
          "√",
          (a) => this.calculator.squareRoot(a)
        );
        break;
      case "8":
        await this.handleUnaryOperation("|x|", (a) =>
          this.calculator.absolute(a)
        );
        break;
      case "9":
        console.log("\n Thank you for using CLI Calculator. Goodbye!\n");
        return false;
      default:
        console.log(" Invalid choice. Please enter a number between 1 and 9.\n");
    }
    return true;
  }

  /**
   * Start the calculator application
   */
  public async start(): Promise<void> {
    let continueRunning = true;
    while (continueRunning) {
      this.displayMenu();
      const choice = await new Promise<string>((resolve) => {
        this.rl.question("Enter your choice (1-9): ", resolve);
      });
      continueRunning = await this.processChoice(choice);
      if (continueRunning) {
        await new Promise<void>((resolve) => {
          this.rl.question("Press Enter to continue...", () => resolve());
        });
      }
    }
    this.rl.close();
  }
}

// Main entry point
const cli = new CalculatorCLI();
cli.start().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
