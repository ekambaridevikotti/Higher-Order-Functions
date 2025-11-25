function processStudents(students) {

  // Step 1: Filter students with marks above 60
  const filteredStudents = students.filter(student => student.marks > 60);

  // Step 2: Sort filtered students in descending order of marks
  const sortedStudents = filteredStudents.sort((a, b) => b.marks - a.marks);

  // Step 3: Map to extract only student names
  const studentNames = sortedStudents.map(student => student.name);

  // Step 4: Return final result
  return studentNames;
}

// Input array
const studentData = [
  { name: "Alice", marks: 58 },
  { name: "Bob", marks: 85 },
  { name: "Charlie", marks: 92 },
  { name: "David", marks: 45 },
  { name: "Emma", marks: 76 },
  { name: "Frank", marks: 63 },
  { name: "Grace", marks: 89 },
  { name: "Hannah", marks: 95 },
  { name: "Ian", marks: 54 },
  { name: "Jack", marks: 79 },
  { name: "Kate", marks: 67 },
  { name: "Leo", marks: 88 },
  { name: "Mia", marks: 91 },
  { name: "Nathan", marks: 72 },
  { name: "Olivia", marks: 82 }
];

// Calling the function and printing output
console.log(processStudents(studentData));
