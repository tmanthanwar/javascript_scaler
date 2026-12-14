const staff = {
    name: "Arav",
    introduce : function(){
        console.log(`Hi I am ${this.name}.`);
    }
}

const boss = {
    name: "Swapnil",
    introduce: staff.introduce
}

boss.introduce(); // Method check which obj is before "." 
// it means this keyword is belong to that object.


function Person(name){ //This is constructor use to create 
    this.name = name; // New objects 
}

const a = new Person("Anish");  // new keyword creates new object
const b = new Person("Mayuri");
const c = new Person("Swati");

console.log(a);
console.log(b);
console.log(c);