const students = [
{
id: 1,
name: "Rahul Patil",
email: "rahul@gmail.com",
course: "MERN Stack",
marks: 85,
city: "Pune",
isActive: true,
},

{
  id: 2,
  name: "Priya Sharma",
  email: "priya@gmail.com",
  course: "Java",
  marks: 92,
  city: "Mumbai",
  isActive: true,
},

{
  id: 3,
  name: "Amit Deshmukh",
  email: "amit@gmail.com",
  course: "Python",
  marks: 68,
  city: "Pune",
  isActive: false,
},

{
  id: 4,
  name: "Sneha Joshi",
  email: "sneha@gmail.com",
  course: "MERN Stack",
  marks: 75,
  city: "Nashik",
  isActive: true,
},

{
  id: 5,
  name: "Rohan Shinde",
  email: "rohan@gmail.com",
  course: "Java",
  marks: 55,
  city: "Mumbai",
  isActive: true,
},

{
  id: 6,
  name: "Neha Pawar",
  email: "neha@gmail.com",
  course: "Python",
  marks: 88,
  city: "Pune",
  isActive: true,
}
]

//display all students
console.log("Display all students")
console.log(students)

//display name, email, course of each students
console.log("Display name, email, course of each students")
const studentsInfo = students.map(students => ({
        name:students.name,
        email:students.email,
        course:students.course,
}
));
console.log(studentsInfo)

//enrolled in mern - stack
console.log("Enrolled in mern - stack")
const mernStudents =students.filter(students => 
    students.course === "MERN Stack",
);
console.log(mernStudents)

//score > 75
console.log("score > 75")
const studentsMarks = students.filter(students =>
    students.marks >=75,
);
console.log(studentsMarks)

//find id is 3
console.log("Id is 3")
const studentsId = students.find(students =>
    students.id == 3,
);
console.log(studentsId)

//marks in descending order
console.log("Marks in descending order")
const studentsOrder = students.sort(students =>
    students.marks,
);
console.log(studentsOrder)
    
//uppercase
console.log("Name in uppercase")
const studentsName = students.sort(students => 
    students.name.toUpperCase()
)
console.log(studentsName)
