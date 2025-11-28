let firstNum = '';
let secondNum = '';
let operator = null;
let display = document.querySelector('.display');

let numbers = document.querySelectorAll('.number');

let plus = document.querySelector('#add');
let sub = document.querySelector('#subtract');
let mul = document.querySelector('#multiply');
let div = document.querySelector('#divide');

let equal = document.querySelector('#equal');
let clear_page = document.querySelector('#clear')


numbers.forEach(number => {
  number.addEventListener('click', function(event) {
    const value = event.target.textContent;

    if (!operator) {
      firstNum += value;
      display.textContent = firstNum;
    } else {
      secondNum += value;
      display.textContent = secondNum;
    }
  });
});

plus.addEventListener('click', function() {
  operator = '+';
  display.textContent = operator;
});

div.addEventListener('click', function() {
  operator = '/';
  display.textContent = operator;
});

sub.addEventListener('click', function() {
  operator = '-';
  display.textContent = operator;
});

mul.addEventListener('click', function() {
  operator = '*';
  display.textContent = operator;
});

equal.addEventListener('click', function() {
  let result;
  if (operator === '+') {
    result = Number(firstNum) + Number(secondNum);
  }
  if(operator === '-') {
    result = Number(firstNum) - Number(secondNum);
  }
  if(operator === '/') {
    result = Number(firstNum) / Number(secondNum);
  }
  if(operator === '*') {
    result = Number(firstNum) * Number(secondNum);
  }
  display.textContent = result;

  firstNum = result.toString();
  secondNum = '';
  operator = null;
});

clear_page.addEventListener('click', function(){
firstNum = '';
secondNum = '';
operator = null;
display.textContent = '';
})
