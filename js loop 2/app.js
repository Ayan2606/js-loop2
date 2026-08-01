var colors = ["Red", "Blue", "Green", "Yellow"];

console.log(colors[0]);
console.log(colors[3]);

colors[1] = "Black";

console.log(colors);


var student = {
    name: "Ali",
    age: 20,
    city: "Karachi"
};

console.log(student.name);

console.log(student.city);

student.city = "Lahore";

console.log(student);


var students = [
    {
        name: "Ali",
        marks: 70,
        atten: true
    },
    {
        name: "Ahmed",
        marks: 50,
        atten: false
    },
    {
        name: "Zubair",
        marks: 90,
        atten: true
    }
];

console.log(students[0].marks);

console.log(students[1].atten);

students[2].marks = 95;

students[1].atten = true;

console.log(students);









var students = [
    {
        name: "Ali",
        marks: 70,
        atten: true
    },
    {
        name: "Ahmed",
        marks: 50,
        atten: false
    },
    {
        name: "Zubair",
        marks: 95,
        atten: true
    }
];

// Print all student names
for (var i = 0; i < students.length; i++) {
    console.log(students[i].name);
}

// Print all student marks
for (var i = 0; i < students.length; i++) {
    console.log(students[i].marks);
}

// Print all student details
for (var i = 0; i < students.length; i++) {
    console.log(students[i].name + " - " + students[i].marks + " - " + students[i].atten);
}