const p1 = new Promise((resolve, reject) => {
    setTimeout(function () {
        resolve("first promise executed");
    }, 2000);
});

const p2 = new Promise((resolve, reject) => {
    setTimeout(function () {
        resolve("second promise executed");
    });
});


async function task() {
    console.log("start");
    const val1 = await p1;
    console.log(val1);
    const val2 = await p2;
    console.log(val2);
    console.log("end");
}

task();
console.log("all task completed");