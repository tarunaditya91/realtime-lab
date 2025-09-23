const { subscribe } = require("diagnostics_channel");

function addOfTwo(a,b){
    return a+b;

}
function multiply(a,b){
    return a*b;
}

function subtract(a,b){
    return a-b;
}

function devide(a,b){
    return a/b;
}

function doOperation(a,b,op){
    return op(a,b)
}

const ans = doOperation(12,83,addOfTwo);
console.log(ans);

console.log(addOfTwo(2,3));
console.log(multiply(2,3));
console.log(subtract(2,3));
console.log(devide(2,3));