var display =  document.getElementsByClassName("display");
var number1 = 0;
var number2 = 0;
var operator = '';

function add_number(number){
    if  (display[0].textContent == "CLR"){
         display[0].textContent = "";
    }
    display[0].textContent += number;

    if (operator == ''){
        number1 *= 10;
        number1 += number;
        return;
    }

    number2 *= 10;
    number2 += number

}

function add_operator(oper){    
    if (display[0].textContent == "CLR")
        return;
    if (number2 != 0 ||(number2 == 0 && operator!='')){
        eq()
        display[0].textContent += oper;
        operator = oper;
        return;
    }
    if (operator == ''){
        display[0].textContent += oper;
    }else{
        display[0].textContent = display[0].textContent.slice(0, -1);
        display[0].textContent += oper;
    }
    operator = oper;    
}

function clr(){
    display[0].textContent = "CLR";
    zero()
}

function eq(){
    if (operator == '+'){
        number1 += number2;  
    }
        if (operator == '-'){
        number1 -= number2;  
    }
        if (operator == '*'){
        number1 *= number2;  
    }
        if (operator == '/'){
        number1 /= number2;  
    }

    display[0].textContent = (number1);
    number2 = 0;
    operator = '';
}

function zero(){
    number1 = 0;
    number2 = 0;
    operator = '';
}