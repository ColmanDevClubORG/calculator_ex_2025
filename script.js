/* **************************************************** 
*               DevClub excercise 2               
*                   CALCULATOR  
/* **************************************************** 
 *  This file implements the logic of a caluclator 
 *  that can do 4 basic operations: (+), (-), (*), (/) 
/* **************************************************** */

let operand;
let operator;
let result;

const display = document.querySelector('.display');
const numbers = document.querySelectorAll('.number');
const operators = document.querySelectorAll('.row.operations button');

numbers.forEach((numButton) => {
  numButton.addEventListener('click', () => {
    if (display.textContent === '0') {
      display.textContent = '';
    }

    operand += numButton.textContent;

    display.textContent += numButton.textContent;
  });
});

operators.forEach((button) => {
  button.addEventListener('click', () => {
    calc();

    operator = button.textContent;
    display.textContent = result + operator;
  });
});

clear.addEventListener('click', handleClear);

equal.addEventListener('click', () => {
  calc();
  display.textContent = result;
  operand = result;
  result = 0;
});

handleClear();

function calc() {
  switch (operator) {
    case '+':
      result = result + parseInt(operand);
      break;
    case '-':
      result = result - parseInt(operand);
      break;
    case '*':
      result = result * parseInt(operand);
      break;
    case '/':
      result = result / parseInt(operand);
      break;
    default:
      result = parseInt(operand);
  }

  operand = '';
  operator = '';
}

function handleClear() {
  operator = '';
  operand = '';
  result = 0;

  display.textContent = '0';
}
