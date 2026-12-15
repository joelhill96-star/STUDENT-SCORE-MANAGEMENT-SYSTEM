// Number 1.  array containing 5 student Objects

const students = [
    {
        name: "Joel Ekezie",
        score: 80,
        Department: "Faculty Of Law",
    },
    {
        name: "James Adidi",
        score: 92,
        Department: "Computer Science",
    },
    {
        name: "Emeka Okafor",
        score: 40,
        Department: "Electrical Engineering",
    },
    {
        name: "Odofin Adekunle",
        score: 76,
        Department: "Economics",
    },
    {
        name: "Charles Umoh",
        score: 65,
        Department: "Agriculture",
    }
];

console.log(students);

students.forEach((student) => {
if (student.score>= 50){   //// Number 2: conditional statements
    console.log(`${student.name} You PASSED`)
} else{
    console.log(`${student.name} You FAILD`)
}
});

// Number 3: Using a for loop to go through the students and display their information;
for (let i = 0; i < students.length; i++) {
  console.log(
    `Name: ${students[i].name}, Score: ${students[i].score}, Department: ${students[i].Department}`
  );
}


// Number 4: a; Using functions: the average score of all students

function calculateAverageScore(students) {
  if (students.length === 0) return 0;

  const totalScore = students.reduce((sum, student) => sum + student.score, 0);
  return totalScore / students.length;

}
const average = calculateAverageScore(students);
console.log("Average Score:", average);

// b; •	A function that displays the details of a particular student
const {name, score, department} = students[3]
console.log(name);
console.log(score);
console.log(department);

// Number 5: ARRAY METHODS:
students.push("Ujunwa") // PUSH Added "Ujunwa" to the END of the Array.
console.log(students);

students.push({ name: "Ujunwa", score: 75, department: "Computer Science" });

const studentNames = students.map((student) => student.name); // map

console.log(studentNames);


const passedStudents = students.filter((student) => student.score >= 50); // Fileter

console.log(passedStudents);

// Number 6: 
students.forEach(({ name: studentName, score: studentScore }) => { // Student names and scores
console.log(studentName);
console.log(studentScore);
});

const passedStudents1 = students.filter((student) => student.score >= 50); //Students who passed

console.log(passedStudents1);

const failedStudents1 = students.filter((student) => student.score < 50); // Students who failed

console.log(failedStudents1);

const totalScore = students.reduce((sum, student) => sum + students.score, 0); //Average Score of the class
const averageScore = totalScore / students.length;

console.log(`Class Average: ${averageScore}`);

const studentNames2 = students.map((student) => student.name); // List Containing only the students' names

console.log(studentNames);