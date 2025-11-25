const mainDisplay = document.querySelector('.main-display');
const minorDisplay = document.querySelector('.minor-display');
const numberButtons = document.querySelectorAll('.number');
const operationButtons = document.querySelectorAll('.operation');
const calculateButton = document.querySelector('#equal');
const clearButton = document.querySelector('#clear');
const duck = document.querySelector(".dancing-duck");
const vegitaWrapper = document.querySelector(".vegita-wrapper");
const body = document.body;

let result = 0;
let arg = 0;
let operation = '';
let isOperationActive = false;

function updateResult() {
    mainDisplay.textContent = result;
    minorDisplay.textContent = '-';
    if (result > 9000) {
        vegitaWrapper.style.display = 'flex';
    } else {
        vegitaWrapper.style.display = 'none';
    }
    if (result == 69) {
        mainDisplay.textContent = "NICE";
    }
    if (result == 42) {
        body.style.backgroundColor = "green";
    } else {
        body.style.backgroundColor = "var(--bg-color)";
    }
};
function updateArg() {
    mainDisplay.textContent = operation + arg;
};

numberButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (!isOperationActive) {
            if (btn.textContent == 'del') {
                result -= result % 10;
                result /= 10;
            } else {
                result *= 10;
                result += parseInt(btn.textContent);
            }
            updateResult();
        } else {
            arg *= 10;
            arg += parseInt(btn.textContent);
            updateArg();
        }
    })
});

operationButtons.forEach (btn => {
    btn.addEventListener('click', () => {
        //if square root, calculate now
        if (btn.textContent == '√') {
            result = squreRootOperation(result);
            updateResult();
            return;
        }
        //if factorial, calculate now
        if (btn.textContent == '!') {
            result = factorial(result);
            updateResult();
            return;
        }
        //if there is already an operation in progress and an arg was already set
        if (isOperationActive && arg != 0) {
            calculate();
        } // but if arg wasn't set, just change the operator
        isOperationActive = true;
        operation = btn.textContent;
        mainDisplay.textContent = operation;
        minorDisplay.textContent = result;
    })
});

calculateButton.addEventListener('click', calculate);

function calculate() {
    if (operation == '+') {
        result = plusOperation(result, arg);
    }
    if (operation == '-') {
        result = minusOperation(result, arg);
    }
    if (operation == '*') {
        result = multiplyOperation(result, arg);
    }
    if (operation == '/') {
        if (arg == 0) {
            clearCalculator();
            mainDisplay.textContent = "EPIC FAIL";
            return;
        }
        result = divideOperation(result, arg);
    }
    if (operation == '^') {
        result = powerOperation(result, arg);
    }
    isOperationActive = false;
    arg = 0;
    operation = '';
    updateResult();
};

clearButton.addEventListener('click', clearCalculator); 
    
function clearCalculator() {
    isOperationActive = false;
    result = 0;
    arg = 0;
    operation = '';
    updateResult();
};

function plusOperation(num1, num2) {
    return num1 + num2;
};

function minusOperation(num1, num2) {
    return num1 - num2;
};

function multiplyOperation(num1, num2) {
    return num1 * num2;
};

function divideOperation(num1, num2) {
    return num1 / num2;
};

function powerOperation(num1, num2) {
    if (num2 == 0) {
        return 1;
    }
    const multiplier = num1;
    while(num2 > 1) {
        num1 *= multiplier;
        num2--;
    }
    return num1;
};

//floored down squere root
function squreRootOperation(num) {
    let root = 1;
    while ((root+1) * (root+1) <= num) {
        root++;
    }
    return root;
}

//factorial
function factorial(num1) {
    if (num1 == 0) {
        return 1;
    }
    while (num1 > 1) {
        return num1 * factorial(num1-1);
    }
    return num1;
}

// duck animation
let duckMaxRightGap = 20;
function setRightBorder() {
    return window.innerWidth - duckMaxRightGap - duck.offsetWidth;
};
let duckX = 20;
let duckSpeed = 1;
let duckDirectionRight = 1;
const duckMaxLeft = 20;
let duckMaxRight;

function animate() {
    duckMaxRight = setRightBorder();
    duckX += duckDirectionRight * duckSpeed;
    duck.style.left = duckX + "px";
    if (duckX < duckMaxLeft || duckX > duckMaxRight) {
        duckDirectionRight *= -1;
    }
    requestAnimationFrame(animate);
}

animate();