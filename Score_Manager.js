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

