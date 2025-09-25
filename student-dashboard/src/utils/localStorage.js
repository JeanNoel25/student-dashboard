// Retrieve all students
export const getStudents = () => {
  const data = localStorage.getItem("students");
  return data ? JSON.parse(data) : [];
};

// Add new student
export const addStudent = (student) => {
  const students = getStudents();
  students.push(student);
  localStorage.setItem("students", JSON.stringify(students));
};

// Update student by ID
export const updateStudent = (id, updatedStudent) => {
  const students = getStudents();
  const index = students.findIndex((s) => s.id === id);
  if (index !== -1) {
    students[index] = updatedStudent;
    localStorage.setItem("students", JSON.stringify(students));
  }
};

// Delete student by ID
export const deleteStudent = (id) => {
  let students = getStudents();
  students = students.filter((s) => s.id !== id);
  localStorage.setItem("students", JSON.stringify(students));
};
