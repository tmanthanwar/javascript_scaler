//forEach
// Executes a callback once for each element. 
// Used for side effect always return undefined 
const nums = [10, 20, 30, 40];

nums.forEach(function (num){
    console.log(num * 2);
});

//Never assign forEach to a variable, it always returns undefined.