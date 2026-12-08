function placeOrder(drink) {
    return new Promise((resolve, reject) => {
        console.log("Taking Order");
        setTimeout(() => {
            if (drink === "coffee") {
                resolve("order placed for coffee.");
            } else {
                reject("Sorry, we only serve coffee.");
            }
        }, 2000);
    });
};

function serveOrder(orderMessage) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(orderMessage + " Order is served.");
        }, 1000);
    });
}

function generateBill(processMessage) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(processMessage + " Bill : Rs.278");
        }, 0);
    });
}

// placeOrder("coffee")
// .then(function(drink) {
//     console.log(drink);
//     return serveOrder(drink);
// }).then(function(orderMessage){
//     console.log(orderMessage);
//     return generateBill(orderMessage);
// }).then(function(bill){
//     console.log(bill);
// }).catch(function(err){
//     console.log(err);
// });


async function serveCustomer(drink) {
    try {
        const order = await placeOrder(drink);
        console.log(order);
        const serve = await serveOrder(order);
        console.log(serve);
        const bill = await generateBill(serve);
        console.log(bill);
    } catch (err) {
        console.log(err);
    }
};

serveCustomer("tea");