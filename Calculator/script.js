// State variables
let currentInput = '0';
let previousInput = '';
let selectedOperation = null;
let resetNextInput = false;

// DOM Elements
const currentDisplay = document.getElementById('current-operand');
const previousDisplay = document.getElementById('previous-operand');

// Render values to screen
function updateDisplay() {
  currentDisplay.innerText = currentInput;
  if (selectedOperation) {
    previousDisplay.innerText = `${previousInput} ${selectedOperation}`;
  } else {
    previousDisplay.innerText = '';
  }
}

// Append digits or decimal point
function appendNumber(number) {
  if (number === '.' && currentInput.includes('.')) return;

  if (currentInput === '0' || resetNextInput) {
    currentInput = number === '.' ? '0.' : number;
    resetNextInput = false;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

// Handle operator selection (+, -, *, /)
function chooseOperation(op) {
  // Normalize symbols for internal consistency
  let normalizedOp = op;
  if (op === '*') normalizedOp = '×';
  if (op === '/') normalizedOp = '÷';

  // If user changes their mind on operator before typing second number
  if (resetNextInput) {
    selectedOperation = normalizedOp;
    updateDisplay();
    return;
  }

  // Calculate pending operations if already set
  if (previousInput !== '' && selectedOperation !== null) {
    compute();
  } else {
    previousInput = currentInput;
  }

  selectedOperation = normalizedOp;
  resetNextInput = true;
  updateDisplay();
}

// Perform calculation
function compute() {
  let result;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  if (isNaN(prev) || isNaN(current) || !selectedOperation) return;

  switch (selectedOperation) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '×':
      result = prev * current;
      break;
    case '÷':
      if (current === 0) {
        alert("Cannot divide by zero");
        clearAll();
        return;
      }
      result = prev / current;
      break;
    default:
      return;
  }

  // Round floating point issues (e.g. 0.1 + 0.2 = 0.3)
  currentInput = (Math.round(result * 1e10) / 1e10).toString();
  selectedOperation = null;
  previousInput = '';
  resetNextInput = true;
  updateDisplay();
}

// Clear all inputs (AC)
function clearAll() {
  currentInput = '0';
  previousInput = '';
  selectedOperation = null;
  resetNextInput = false;
  updateDisplay();
}

// Delete last character (DEL)
function deleteNumber() {
  if (resetNextInput) return;
  if (currentInput.length === 1) {
    currentInput = '0';
  } else {
    currentInput = currentInput.slice(0, -1);
  }
  updateDisplay();
}

// Keyboard input support
window.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
    appendNumber(e.key);
  } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
    e.preventDefault();
    chooseOperation(e.key);
  } else if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    compute();
  } else if (e.key === 'Backspace') {
    deleteNumber();
  } else if (e.key === 'Escape') {
    clearAll();
  }
});