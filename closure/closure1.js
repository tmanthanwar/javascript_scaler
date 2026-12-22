// Closure is the mechanism which remebers the variables 
// and parametere of outer function even after outer function 
// finished executing.

function createCount() {
    let count = 0;

    function inner() {
        count = count + 1;
        console.log("count is: ", count);
    }
    return inner;
}

const myCount = createCount();
myCount();
myCount();
myCount();