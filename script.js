const number = document.querySelectorAll(".number")
const display = document.querySelector(".display")

let input = "", x = "", y = "", sum = ""

number.forEach(button => {
    button.addEventListener('click', function () {
        console.log(button.textContent)
        input = input + button.textContent
        if (operation !== "")
            display.textContent = x + " " + operation + " " + input
        else {
            display.textContent = input
        }
    })
})

const sub = document.getElementById("subtract")
const add = document.getElementById("add")
const mul = document.getElementById("multiply")
const div = document.getElementById("divide")
const eql = document.getElementById("equal")
const clr = document.getElementById("clear")

const op = [add, sub, mul, div]
let operation = ""

op.forEach(button => {
    button.addEventListener('click', function () {
        operation = button.textContent
        x = input
        input = ""
        display.textContent = x + " " + operation + " "
    })
})

eql.addEventListener('click', function () {
    if (input === "" && x === "") {
        return
    }

    if (operation === "" && input !== "") {
        display.textContent = input
        x = input
        return
    }

    y = input
    num1 = Number(x)
    num2 = Number(y)
    switch (operation) {
        case "+":
            sum = num1 + num2
            break
        case "-":
            sum = num1 - num2
            break
        case "*":
            sum = num1 * num2
            break
        case "/":
            if (num2 == 0) {
                sum = "Error"
                input = ""
                x = ""
                y = ""
                operation = ""
                break;
            }
            else {
                sum = num1 / num2
                break
            }
    }

    if (sum=="Error"){
        display.textContent= sum
        return
    }

    display.textContent = sum
    input = sum.toString()
    x = input
    operation = ""
})

clr.addEventListener('click', function () {
    input = ""
    x = ""
    y = ""
    sum = ""
    operation = ""
    display.innerHTML = "&nbsp; "


})