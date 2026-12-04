function makeChai() {
    return new Promise(function(resolve, reject){
        console.log("Making chai...");
        setTimeout(function(){
            resolve("Chai is ready");
        });
    });
}


function tostBread(message) {
    return new Promise(function(resolve, reject){
        console.log("Received:", message);
        setTimeout(function(){
            resolve("Bread is ready");
            //reject("Bread is burnt!"); check with this line 
            // to see how catch block works.
            // both line will not be executed 
            // because resolve has already been called.
        });
    });
}

function serveChaiBread(message) {
    return new Promise(function(resolve, reject){
        console.log("Received: ", message);
        console.log("Serving breakfast...");
        setTimeout(function(){
            resolve("Chai and bread are served!");
        });
    });
}

makeChai().then(function(chaiResult){
    console.log(chaiResult);
   return tostBread(chaiResult);
}).then(function(breadResult){
    console.log(breadResult);
    return serveChaiBread(breadResult);
}).then(function(breakfastResult){
    console.log(breakfastResult);
}).catch(function(error){
    console.error("An error occurred:", error);
});