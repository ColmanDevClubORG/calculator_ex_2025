const display = document.querySelector('.display');
const numberButtons = document.querySelectorAll('.number');
const clearButton= document.querySelector('#clear');

const add_op= document.getElementById('add');
const subtract_op=document.getElementById('subtract');
const divide_op=document.getElementById('divide');
const multiply_op=document.getElementById('multiply');
const equalButton = document.getElementById('equal');

numberButtons.forEach((button)=>
{
    const value=button.innerText;
    button.addEventListener('click',()=>{
        if(display.innerText === '')

            {
                display.innerText=value;
            }
            else
            {
                display.innerText+=value;
            }
    });
    
});
 clearButton.addEventListener('click', ()=> {

        display.innerText= '';
    });

add_op.addEventListener('click',()=>{
    
    display.innerText+='+';
});

subtract_op.addEventListener('click',()=>
{
    display.innerText+='-';

});
divide_op.addEventListener('click',()=>
{
    display.innerText+='/';
});
multiply_op.addEventListener('click',()=>{
    display.innerText+='*';
});

equalButton.addEventListener('click',()=>{
    const expression= display.innerText;
    try{
        const result= calc(expression);
        display.innerText=result;
    }
    catch(e)
    {
        display.innerText= '';
    }
})
function calc(expression)
{
    return Function(`"use strict"; return (${expression})`)();
}

