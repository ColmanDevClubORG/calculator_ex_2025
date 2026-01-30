let x = null;
let y = null;
let result = null;
let operator = null;

let numbers = document.querySelectorAll('.number');

let plus = document.querySelector('#add');
let minus = document.querySelector('#subtract');
let mult = document.querySelector('#multiply');
let div = document.querySelector('#divide');
let display = document.querySelector('.display');
let equal = document.querySelector('#equal');
let clear = document.querySelector('#clear');

function numberListener(buttons) {
    buttons.forEach((btn) => {
        btn.addEventListener('click', function(e) {
            const val = e.target.textContent;

            if (operator === null) {
                if (x === null) {
                    x = val;
                } else {
                    x += val;
                }
                display.textContent = x;
            } else {
                if (y === null) {
                    y = val;
                } else {
                    y += val;
                }
                display.textContent = y;
            }
        });
    });
}

numberListener(numbers);

plus.addEventListener('click', function() {
    operator = '+';
});
minus.addEventListener('click', function() {
    operator = '-';
});
mult.addEventListener('click', function() {
    operator = '*';
});
div.addEventListener('click', function() {
    operator = '/';
});

equal.addEventListener('click', function() {
    if (x === null || y === null) return;

    const numX = Number(x);
    const numY = Number(y);

    if (operator === '/' && numY === 0) {
        display.textContent = 'error';
        resetCalculator(); // איפוס המשתנים
        return;
    }

    if (operator === '+') {
        result = numX + numY;
    } else if (operator === '-') {
        result = numX - numY;
    } else if (operator === '*') {
        result = numX * numY;
    } else if (operator === '/') {
        result = numX / numY;
    }

    display.textContent = result;

    x = String(result);
    y = null;
    operator = null;
});

clear.addEventListener('click', function() {
    display.textContent = 0;
    resetCalculator();
});

function resetCalculator() {
    x = null;
    y = null;
    operator = null;
    result = null;
}