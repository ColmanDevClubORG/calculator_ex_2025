let display=document.querySelector('.display')
let x,y;
let result;
let operator;

let plus = document.getElementById('add')
let subtract = document.getElementById('subtract')
let multiply = document.getElementById('multiply')
let divide = document.getElementById('divide')

plus.addEventListener('click', function(){
    operator='+';
    display.textContent='+';
})
subtract.addEventListener('click', function(){
    operator='-';
    display.textContent='-';
})
multiply.addEventListener('click', function(){
    operator='*';
    display.textContent='*';
})
divide.addEventListener('click', function(){
    operator='/';
    display.textContent='/';
})

let equal = document.querySelector('#equal')

let num = document.querySelectorAll('.number').forEach(btn=>{
    btn.addEventListener('click', function(){
        if(!operator){
            x=Number(btn.textContent);
            display.textContent=btn.textContent;
        }
        else{
            y=Number(btn.textContent);
            display.textContent=btn.textContent;
        }
    })
})


equal.addEventListener('click', function(){
    if(operator=='+'){
        result=x+y;
        display.textContent=result;
    }
    if(operator=='-'){
        result = x-y;
        display.textContent=result;
    }
    if(operator=='*'){
        result=x*y;
        display.textContent=result;
    }
    if(operator=='/'){
        result=x/y;
        display.textContent=result;
    }
    operator='';
    x=result;
    
})

let clear = document.getElementById('clear')
clear.addEventListener('click', function(){
    x=0;
    y=0;
    operator='';
    display.textContent=""
})


