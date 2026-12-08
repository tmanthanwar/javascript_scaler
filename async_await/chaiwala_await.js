function makeChai(){
    return new Promise(function(resolve, reject){
        console.log("Making chai...");
        setTimeout(function(){
            resolve("Chai is ready");
        }, 1000);
    });  
}

function toasteBread(message){
    return new Promise(function(resolve, reject){
        console.log("Received: ", message);
        setTimeout(function(){
            resolve("Bread is toasted");
        }, 1500);
    });
}

function serveOrder(message){
    return new Promise(function(resolve, reject){
        console.log("received: ", message);
        setTimeout(function(){
            resolve("Order is served");
        }, 1000);
    });
}

const chaiResult = await makeChai();
console.log(chaiResult);
const toastResult = await toasteBread(chaiResult);
console.log(toastResult);
const order = await serveOrder(toastResult);
console.log(order);
