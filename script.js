let input1 = "",
  input2 = "",
  result = null;
lastOpr = "";
newNumbers = true;

const numberButtons = document.querySelectorAll(".number");
let display = document.querySelector(".display");

// # Get numbers from the user
numberButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    console.log("btn", btn);
    getNumbers(btn.textContent);
  });
});

// # Receive numbers and save them to the right input
function getNumbers(number) {
  if (newNumbers) {
    input1 += number;
    display.textContent = input1;
  } else {
    input2 += number;
    display.textContent = input1 + lastOpr + input2;
  }
}

// # Get the Operator and calculate the number
function getOperator(opr) {
  if (newNumbers) {
    lastOpr = opr;
    display.textContent = input1 + opr;
    newNumbers = false;
  } else {
    input1 = +input1;
    input2 = +input2;
    display.textContent = input1 + lastOpr + input2;

    switch (lastOpr) {
      case "+":
        result = input1 + input2;
        break;
      case "-":
        result = input1 - input2;
        break;
      case "*":
        result = input1 * input2;
        break;
      case "/":
        result = input1 / input2;
        break;
    }

    if (opr === "=") {
      if (input2 === "") {
        display.textContent = "";
      } else {
        clearAll(opr);
      }
    }

    display.textContent = result;
    input1 = result;
    lastOpr = "";
  }
}

// # Clear the date for another calculate
function clearAll(equal) {
  if (equal !== "=") {
    display.innerHTML = "&nbsp;";
    result = null;
    input1 = "";
    input2 = "";
    newNumbers = true;
    lastOpr = "";
  } else {
    display.textContent = result;
    input1 = result;
    input1 = `` + input1;
    input2 = "";
    newNumbers = true;
  }
}
