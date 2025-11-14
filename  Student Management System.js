//self-code with google reference

// let students = [];

// //add a new student
// function addStudent() {
//   let id = prompt("Enter Student ID:");
//   let name = prompt("Enter Student Name:");
//   let age = prompt("Enter Age:");
//   let grade = prompt("Enter Grade:");
//   let course = prompt("Enter Course:");

//   //check for duplicate ID
//   let exists = students.some(student => student.id === id);
//   if (exists) {
//     alert("Student with this ID already exists!");
//     return;
//   }

//   //validate input
//   if (!id || !name || !age || !grade || !course) {
//     alert("All fields are required!");
//     return;
//   }

//   let student = { id, name, age: Number(age), grade, course };
//   students.push(student);
//   alert(`Added student: ${name}`);
// }

// //view all students
// function viewStudents() {
//   if (students.length === 0) {
//     alert("No students found!");
//     return;
//   }

//   let list = "Student List:\n";
//   students.forEach(s => {
//     list += `${s.id}. ${s.name} - ${s.course} (${s.grade})\n`;
//   });
//   alert(list);
// }

// //update a student
// function updateStudent() {
//   let id = prompt("Enter Student ID to Update:");
//   let student = students.find(s => s.id === id);

//   if (!student) {
//     alert("Student not found!");
//     return;
//   }

//   let newGrade = prompt(`Enter new Grade (current: ${student.grade}):`);
//   let newCourse = prompt(`Enter new Course (current: ${student.course}):`);

//   if (newGrade) student.grade = newGrade;
//   if (newCourse) student.course = newCourse;

//   alert(`Updated student ID ${id}`);
// }

// // delete a student
// function deleteStudent() {
//   let id = prompt("Enter Student ID to Delete:");
//   let index = students.findIndex(s => s.id === id);

//   if (index === -1) {
//     alert("Student not found!");
//     return;
//   }

//   let removed = students.splice(index, 1)[0];
//   alert(`Deleted student: ${removed.name}`);
// }

// //search for a student
// function searchStudent() {
//   let id = prompt("Enter Student ID to Search:");
//   let student = students.find(s => s.id === id);

//   if (!student) {
//     alert("Student not found!");
//     return;
//   }

//   alert(`Student Found:\nID: ${student.id}\nName: ${student.name}\nAge: ${student.age}\nGrade: ${student.grade}\nCourse: ${student.course}`);
// }

// //menu
// function mainMenu() {
//   let choice;

//   while (true) {
//     choice = prompt(
//       "Student Management System\n\n1. Add Student\n2. View All Students\n3. Update Student\n4. Delete Student\n5. Search Student\n6. Exit\n\nEnter your choice (1-6):"
//     );

//     switch (choice) {
//       case "1":
//         addStudent();
//         break;
//       case "2":
//         viewStudents();
//         break;
//       case "3":
//         updateStudent();
//         break;
//       case "4":
//         deleteStudent();
//         break;
//       case "5":
//         searchStudent();
//         break;
//       case "6":
//         alert("Exiting Program...");
//         return;
//       default:
//         alert("Invalid choice! Please enter a number between 1 and 6.");
//     }
//   }
// } 
// mainMenu();