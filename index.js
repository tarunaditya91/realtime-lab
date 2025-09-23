// const fs = require('fs');

// function print(err,data){
//     if(err){
//         console.log("File not found");
//     }
//     else{
//         console.log(data);
//     }
// }
// // fs.readFile('./a.txt', 'utf-8',print); // read file asynchronously

// // console.log("hi");
// // // let cf2 = fs.readFileSync('./b.txt', 'utf-8');// reads the file synchronously 
// // // console.log(cf2);
// function setTimeoutPromisified(ms){
//     return new Promise(resolve => setTimeout(resolve, ms));
// }

// function callback(){
//     console.log("Callback function called after 2 seconds");
// }

// setTimeoutPromisified(2000).then(callback);

// function add(){
//     console.log("Add function called");
// }

// setTimeout(add, 2000);

// console.log("Hello");

function promiseCallBack(resolve){
    setTimeout(resolve, 2000);
}

function main(){
    console.log("Hello");
}

promiseCallBack(main);