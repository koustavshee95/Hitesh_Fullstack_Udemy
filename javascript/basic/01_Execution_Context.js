//How to execute JavaScript code
//Javascript Execution Context

let val1 = 10;
let val2 = 20;

function addNumber(num1, num2) {
  let total = num1 + num2;
  return total;
}

let result = addNumber(val1, val2);
let result2 = addNumber(50, 60);

console.log(result);
console.log(result2);

//javascript Single Threaded Language

//1)Global Execution Context - First Execution Context(step -1)
//2)Function Execution Context
//3)Eval Execution Context -- Not used often

//1.a)memory creation phase( in this phase memory is allocated to variables and functions)(val1- undefined, val2- undefined, addNumber - function-defination, result1-undefined, result2-undefined)(creation phase)(step -2)

//1.b)code execution phase(val1-10,val2-20, addNumber- 
// 2.a)create one new execution context(new variable enviroment + Execution Threat) how many time we will write function this phase will repeat again and again. 
// 2.b)here create one another memory creation phase val1-undefined,val2-undefined,total-undefined.
// 2.c)new create one execution context val1-10,val2-20, total-30 and will return to parent execution context(global execution execution context) also delete the function execution execution context )(step-3).

//now let see the line number 13.
//13.a)create one new execution context(new variable enviroment + Execution Threat) how many time we will write function this phase will repeat again and again. 
//13.b)here create one another memory creation phase val1-undefined,val2-undefined,total-undefined.
//13.c)new create one execution context val1-50,val2-60, total-110 and will return to parent execution context(global execution execution context) also delete the function execution execution context )(step-4).

//# now lets learn call stack(Execution Stack)
//call stack is a data structure which follows LIFO(Last In First Out) principle.
//when we create one execution context it will be added to the call stack and when the execution context is completed it will be removed from the call stack.
//when we run the code first global execution context will be created and added to the call stack.
//when we call the function addNumber() a new execution context will be created and added to the call stack.
//when the function execution is completed the execution context will be removed from the call stack.
//finally when the global execution context is completed it will be removed from the call stack and the call stack will be empty.
//call stack is used to keep track of the execution context.


function one() {
  console.log("one");
  two();
}
function two() {
  console.log("two");
  three();
}
function three() {
  console.log("three");
}

one();
two();
three();


