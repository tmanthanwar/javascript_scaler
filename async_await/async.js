async function fetchData() {
    return "data";
    // above line is same as return Promise.resolve("data");
}

const result = fetchData();
console.log(result); // output : Promise { 'data' }

// When we return nothing from function then the value is undefined
async function doNothing() { //async function always returns a promise
    // return "data";
}

// ======================================================================================================== 


const d = doNothing();
console.log(d); // output : undefined;



async function doNothing() {                       //async function always returns a promise
    return new Promise(function (resolve, reject) { // Here it is explicitly returning a Promise
        resolve("Already a promise");
    });
}

doNothing()                     //const value = doNothing();
    .then(function (value) {          //console.log(value);  output :
        console.log(value);         //
    });