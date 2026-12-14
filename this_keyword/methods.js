const student = {
    name : "Arav",
    introduce : function(){
        console.log(`Hi i am ${student.name}.`); // we are hardcoding data here.
        console.log();
    }
}

student.introduce();

const teacher = {
    name: "Suraj",
    introduce :  student.introduce
}

teacher.introduce();// This line will take a student obj in method
// It will print "Hi i am Arav.""

// reusabilit of function

const students = {
    name : "manav",
    introduce : function(person){// Here person is an Object. we have to pass an obj in introduce method.
        console.log(`Hi i am ${person.name}.`);// But it takes to much space again and again.
    }
}

const teachers = {
    name: "Suraj",
    introduce :  students.introduce
}

teachers.introduce(teachers);