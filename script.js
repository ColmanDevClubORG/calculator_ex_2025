const display = document.querySelector('.display');
const numberButtons = document.querySelectorAll('.number');
const clearButton = document.querySelector('#clear');

const addOp = document.getElementById('add');
const subtractOp = document.getElementById('subtract');
const divideOp = document.getElementById('divide');
const multiplyOp = document.getElementById('multiply');
const equalButton = document.getElementById('equal');

numberButtons.forEach((button) => {
  const value = button.innerText;
  button.addEventListener('click', () => {
    if (display.innerText === '') {
      display.innerText = value;
    } else {
      display.innerText += value;
    }
  });
});

clearButton.addEventListener('click', () => {
  display.innerText = '';
});

addOp.addEventListener('click', () => {
  display.innerText += '+';
});

subtractOp.addEventListener('click', () => {
  display.innerText += '-';
});

divideOp.addEventListener('click', () => {
  display.innerText += '/';
});

multiplyOp.addEventListener('click', () => {
  display.innerText += '*';
});

equalButton.addEventListener('click', () => {
  const expression = display.innerText;
  try {
    const result = calc(expression);
    display.innerText = result;
  } catch (e) {
    display.innerText = '';
  }
});

function calc(expression) {
  const operators = ['+', '-', '*', '/'];
  let op = null;
  let opIndex = -1;

  for (const candidate of operators) {
    const idx = expression.indexOf(candidate);
    if (idx > 0) {
      op = candidate;
      opIndex = idx;
      break;
    }
  }

  if (op === null || opIndex === -1 || opIndex === expression.length - 1) {
    throw new Error('Invalid expression');
  }

  const left = expression.slice(0, opIndex);
  const right = expression.slice(opIndex + 1);

  const a = Number(left);
  const b = Number(right);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error('Invalid number');
  }

  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      if (b === 0) {
        throw new Error('Division by zero');
      }
      return a / b;
    default:
      throw new Error('Unknown operator');
  }
}
