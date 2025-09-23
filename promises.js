function random(resolve){// resolve is also function
    resolve();
}


let p = new Promise(random);// a promise is supposed to return u something eventually
// console.log(p);



// using the eventual value returned by the promise
function callback(){
    console.log("Promise succeded");
}
p.then(callback);// then is used to attach a callback to the promise



