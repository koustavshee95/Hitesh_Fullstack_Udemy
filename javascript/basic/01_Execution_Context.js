//How to execute JavaScript code
//Javascript Execution Context


//javascript Single Threaded Language
//Global Execution Context - First Execution Context
//Function Execution Context
//Eval Execution Context -- Not used often

//memory creation phase( in this phase memory is allocated to variables and functions)
//code execution phase

let val1 = 10;
let val2 = 20;

function addNumber(num1,num2) {
    let total = num1 + num2;
    return total;
};

let result = addNumber(val1,val2);  
let result2 = addNumber(50,60);

console.log(result);
console.log(result2);

