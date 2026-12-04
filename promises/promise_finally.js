const chaiWala = new Promise(function (resove, reject) {
    console.log("chaiwala is making chai");
    setTimeout(function () {
        let chaiReady = false;
        if (chaiReady) {
            resove("chai is ready");
        } else {
            reject("chai is not ready, no milk is available");
        }
    });
});

console.log("before.then()");
chaiWala.then(function (value) {
    console.log("inside.then() and value is:", value);
}).catch(function (error) {
    console.log("inside.catch() and error is:", error);
}).finally(function () {
    console.log("inside.finally() and chaiwala is going home");
});

// This will handle whether the promise is resolved or rejected.
// and finally block will be executed in both cases.