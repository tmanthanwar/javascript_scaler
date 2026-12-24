
function categorizeStudents(students) {
    let result = {
        toppers: [],
        average: [],
        belowAvg: []
    }

    for (const student of students) {
        if (student.score >= 80) {
            result.toppers.push(student.name);
        } else if (student.score >= 50 && student.score < 80) {
            result.average.push(student.name);
        } else {
            result.belowAvg.push(student.name);
        }
    }

    return result;
}

const students = [
    { name: "Alice", score: 92 },
    { name: "Bob", score: 65 },
    { name: "Charlie", score: 45 },
    { name: "Diana", score: 88 },
    { name: "Eve", score: 30 },
    { name: "Frank", score: 72 },
]

console.log(categorizeStudents(students));