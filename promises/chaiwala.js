const chaiWala = new Promise(function(resolve, reject){
    console.log("Chaiwala is making chai...");
    resolve("Chai is ready");
});

console.log(chaiWala);
// // The console.log(chaiwala is making chai) runs right away 
// // because the function you pass to new Promise(...)—called the executor—is synchronous. 
// // JavaScript runs it immediately when the promise is created, not when .then() is called later.

console.log("===========================================================");

const promise1 = new Promise(function(resolve, reject){
    console.log("Chaiwala is making chai...");

    setTimeout(function(){
        let chaiwalaIsBusy = true;
        if(chaiwalaIsBusy){
            resolve("Chai is ready");
        }else{
            reject("Chaiwala is busy, please wait...");
        }
    },3000);
});

console.log(promise1);

// But in this case, the console.log(promise1) will log a pending promise 
// because the executor function contains an asynchronous operation (setTimeout). 
// The promise will only be resolved or rejected after the timeout completes, 
// which is why it shows as pending initially.
// If it reject it will throw an error because we have not handled the rejection.

const promise2 = new Promise(function(resolve, reject){
    console.log("Chaiwala is making chai...");

    setTimeout(function(){
        let chaiwalaIsBusy = false;
        if(chaiwalaIsBusy){
            resolve("Chai is ready");
        }else{
            reject("Chaiwala is busy, please wait...");
        }
    },3000);
});

console.log("before .then()");
console.log(promise2)
promise2.then(function(value){
    console.log("fulfiled promise2 with value: " + value);
}).catch(function(error){
    console.log("rejected promise2 with error: " + error);
});

console.log("after .then()");