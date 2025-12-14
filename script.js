let firstNumber = '';
let secondNumber = '';
let operator = '';
let shouldResetDisplay = false;

const currentDisplay = document.querySelector('.current-display');
const historyDisplay = document.querySelector('.history');

const numbers = document.querySelectorAll('.number');
const clear = document.querySelector('#clear');
const operators = document.querySelectorAll('.operations button');
const equal = document.querySelector('#equal');

numbers.forEach(function(button) {
    
    button.addEventListener('click', function() {
        
        if (currentDisplay.textContent.trim() === '' || shouldResetDisplay === true) {
            currentDisplay.textContent = button.textContent;
            shouldResetDisplay = false;
        } else {
            currentDisplay.textContent += button.textContent;
        }
        
    });
});

clear.addEventListener('click', function() {
    currentDisplay.textContent = '';
    historyDisplay.textContent = '';
});

operators.forEach(function(button) {
    button.addEventListener('click', function() {
        firstNumber = currentDisplay.textContent;
        operator = button.textContent;
        historyDisplay.textContent = firstNumber + ' ' + operator;

        shouldResetDisplay = true;
    });
});

equal.addEventListener('click', function() {
    secondNumber = currentDisplay.textContent;

    let num1 = parseFloat(firstNumber);
    let num2 = parseFloat(secondNumber);
    let result = 0;

    if (operator === '+') {
        result = num1 + num2;
    } else if (operator === '-') {
        result = num1 - num2;
    } else if (operator === '*') {
        result = num1 * num2;
    } else if (operator === '/') {
        result = num1 / num2;
    }

    currentDisplay.textContent = result;
    historyDisplay.textContent = firstNumber + ' ' + operator + ' ' + secondNumber;
    shouldResetDisplay = true;
})