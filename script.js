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

// --- פונקציה לטיפול בלחיצה על מספרים (החלק שהיה חסר) ---
function numberListener(buttons) {
    buttons.forEach((btn) => {
        btn.addEventListener('click', function(e) {
            const val = e.target.textContent;

            if (operator === null) {
                // הזנת המספר הראשון (x)
                if (x === null) {
                    x = val;
                } else {
                    x += val;
                }
                display.textContent = x;
            } else {
                // הזנת המספר השני (y)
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

// הפעלת הפונקציה על כפתורי המספרים
numberListener(numbers);

// --- מאזינים לאופרטורים ---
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

// --- כפתור שווה ---
equal.addEventListener('click', function() {
    // אם לא הוזנו מספרים, לא עושים כלום
    if (x === null || y === null) return;

    const numX = Number(x);
    const numY = Number(y);

    // טיפול בחלוקה ב-0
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

    // הכנה להמשך חישוב
    x = String(result);
    y = null;
    operator = null;
});

// --- כפתור ניקוי (Clear) ---
clear.addEventListener('click', function() {
    display.textContent = 0;
    resetCalculator();
});

// פונקציית עזר לאיפוס המשתנים (כדי למנוע חזרות בקוד)
function resetCalculator() {
    x = null;
    y = null;
    operator = null;
    result = null;
}