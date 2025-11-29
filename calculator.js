let displayText = "\xa0";

const buttons = document.querySelectorAll("button");
const display = document.querySelector(".display");

buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    if (!validateIput(displayText, event.target.innerText)) {
      displayInvalidInputMessage(displayText, display);
      return;
    }

    displayText = processInput(displayText, event);

    display.innerText = displayText;
  });
});

const processInput = (input, event) => {
  if (event.target.id == "equal") return calculate(input);
  else if (event.target.id == "clear") return "\xa0";
  else return (input += event.target.innerText);
};

const calculate = (expression) => {
  try {
    let result = eval(expression);
    return result.toString();
  } catch (e) {
    return "\xa0";
  }
};

const validateIput = (expression, newChar) => {
  const ops = "+-*/";
  const last = expression === "\xa0" ? "" : expression.at(-1);

  if (ops.includes(last) && ops.includes(newChar)) return false;
  if (ops.includes(last) && newChar == "=") return false;
  if (last == "/" && newChar == "0") return false;
  return true;
};

const displayInvalidInputMessage = (expression, displayElement) => {
  displayElement.innerText = "invalid input";

  setTimeout(() => displayExpression(expression, displayElement), 500);
};
const displayExpression = (expression, displayElement) => {
  displayElement.innerText = expression;
};
