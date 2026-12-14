// const btn = document.querySelector("#btn");

// btn.addEventListener('click', (e) => {
//     console.log(e.target);
//     console.log(e.currentTarget);
// });

const btn = document.querySelector("#btn");

btn.addEventListener('click', function (e) {
    console.log(this);
   console.log(e.target);
   console.log(e.currentTarget);
});