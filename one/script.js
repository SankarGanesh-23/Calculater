let currentOperand = '';
let previousOperand = '';
let operation = null;

const currentOperandText = document.getElementById('currentOperand');
const previousOperandText = document.getElementById('previousOperand');

function appendNumber(num) {
  if (num === '.' && currentOperand.includes('.')) return;
  if (num === '0' && currentOperand === '0') return;
  if (currentOperand === '0' && num !== '.') {
    currentOperand = num;
  } else {
    currentOperand = currentOperand.toString() + num.toString();
  }
  updateDisplay();
}

function chooseOperation(op) {
  if (currentOperand === '') return;
  if (previousOperand !== '') {
    compute(); 
  }
  operation = op;
  previousOperand = currentOperand;
  currentOperand = '';
  updateDisplay();
}

function compute() {
  let prev = parseFloat(previousOperand);
  let current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return;
  let result;
  switch (operation) {
    case '+': result = prev + current; break;
    case '-': result = prev - current; break;
    case '*': result = prev * current; break;
    case '/':
      if (current === 0) { result = 'Error'; break; } 
      result = prev / current; break;
    default: return;
  }
  if (typeof result === 'number') {
    result = Math.round(result * 1e10) / 1e10;
    currentOperand = result.toString();
  } else {
    currentOperand = result; 
  }
  operation = null;
  previousOperand = '';
  updateDisplay();
}

function clearAll() {
  currentOperand = '';
  previousOperand = '';
  operation = null;
  updateDisplay();
}

function deleteDigit() {
  currentOperand = currentOperand.toString().slice(0, -1);
  updateDisplay();
}

function updateDisplay() {
  currentOperandText.innerText = currentOperand === '' ? '0' : currentOperand;
  if (operation != null && previousOperand !== '') {
    previousOperandText.innerText = `${previousOperand} ${operation}`;
  } else {
    previousOperandText.innerText = '';
  }
}

document.querySelectorAll('.number').forEach(btn => {
  btn.addEventListener('click', () => appendNumber(btn.dataset.num));
});

document.querySelectorAll('.operator').forEach(btn => {
  btn.addEventListener('click', () => chooseOperation(btn.dataset.op));
});

document.getElementById('equals').addEventListener('click', () => compute());
document.getElementById('clear').addEventListener('click', () => clearAll());
document.getElementById('delete').addEventListener('click', () => deleteDigit());

window.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
    appendNumber(e.key);
  } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
    chooseOperation(e.key);
  } else if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    compute();
  } else if (e.key === 'Backspace') {
    deleteDigit();
  } else if (e.key.toLowerCase() === 'c') {
    clearAll();
  }
});
