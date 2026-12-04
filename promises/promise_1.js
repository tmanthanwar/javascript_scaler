// const chaiwala = new Promise(function(resolve, reject){
//     console.log("chaiwal is making chai");
//     reject("chai is ready");
// });

// console.log(chaiwala);
// Above code gives error with value (chai is ready).
 

const chaiWala = new Promise(function(resolve, reject){
    console.log("chaiwala is making chai");

    setTimeout(() => {
        let chaiReady = false;
        if(chaiReady){
            resolve("chai is ready");
        } else {
            reject("chai is not ready, no milk is available");
        }
    }, 3000);
});

console.log(chaiWala); // its only shows pending state and cought error because promise is rejected after 3 seconds and
// javascript treats an unhandled promise rejection as uncaught error.


// const chaiWala = new Promise(function(resolve, reject){
//     console.log("chaiwala is making chai");

//     setTimeout(() => {
//         let chaiReady = true;
//         if(chaiReady){
//             resolve("chai is ready");
//         } else {
//             reject("chai is not ready, no milk is available");
//         }
//     }, 3000);
// });

// console.log(chaiWala);// its only shows pending state 
// //because promise is not resolved or rejected yet. 
// // It will be resolved after 3 seconds.