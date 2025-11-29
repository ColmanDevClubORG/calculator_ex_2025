const display = document.querySelector(".display");
const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operators");

let equal = document.querySelector("#equal");
let clear = document.querySelector("#clear");

let calcArray = [];
let bigNumber = "";
let flag = false;

numbers.forEach((num) => {
  num.addEventListener("click", () => {
    if (flag == true) {
      display.textContent = "";
      bigNumber = "";
      flag = false;
      calcArray = [];
    }
    bigNumber += num.textContent;
    display.textContent += num.textContent;
  });
});

operators.forEach((op) => {
  op.addEventListener("click", () => {
    if (bigNumber === "") {
      display.textContent = "Enter a number first!";
      flag = true;
      return;
    }
    if (flag == true) {
      display.textContent = "";
      flag = false;
      calcArray = [];
    }
    if (bigNumber != "") {
      calcArray.push(bigNumber);
      bigNumber = "";
    }
    calcArray.push(op.textContent);
    display.textContent += op.textContent;
  });
});

clear.addEventListener("click", () => {
  display.textContent = "";
  flag = false;
  calcArray = [];
  bigNumber = "";
});

equal.addEventListener("click", () => {
  flag = true;
  if (bigNumber != "") {
    calcArray.push(bigNumber);
    bigNumber = "";
  }
  if (!validation(calcArray)) {
    return;
  } else {
    calcArray[0] = calculate(calcArray);
    display.textContent = calcArray[0];
  }
  return;
});

function validation(array) {
  for (let i = 0; i < array.length; i++) {
    if (array[0] == "") {
      display.textContent = "Enter a number first!";
      return false;
    }

    if (array[i] == "") {
      display.textContent = "U didn't put a number in slot " + i;
      return false;
    }

    if (
      ["+", "-", "*", "/"].includes(array[i]) &&
      ["+", "-", "*", "/"].includes(array[i - 1])
    ) {
      display.textContent = "Enter only one operator";
      return false;
    }

    if (array[i - 1] === "/" && array[i] === "0") {
      display.textContent = "Not possible to divide by 0";
      return false;
    }

    if (array.length !== 3) {
      display.textContent = "Enter only two numbers";
      return false;
    }
  }

  return true;
}

function calculate(array) {
  let num1 = Number(array[0]);
  let op = array[1];
  let num2 = Number(array[2]);

  if (op == "+") return num1 + num2;
  if (op == "-") return num1 - num2;
  if (op == "*") return num1 * num2;
  if (op == "/") return num1 / num2;
}
