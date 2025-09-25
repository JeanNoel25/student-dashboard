import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStudents, updateStudent, deleteStudent } from "../utils/localStorage";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Student() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const students = getStudents();
    const foundStudent = students.find((s) => s.id === id);
    if (!foundStudent) {
      alert("Student not found");
      navigate("/");
      return;
    }
    setStudent(foundStudent);
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!student.firstName) newErrors.firstName = "First name required";
    if (!student.lastName) newErrors.lastName = "Last name required";
    if (!student.email) newErrors.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(student.email)) newErrors.email = "Invalid email";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpdate = () => {
    if (!validate()) return;
    updateStudent(id, student);
    toast.success("Student updated successfully!");
    navigate("/");
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      deleteStudent(id);
      toast.success("Student deleted successfully!");
      navigate("/");
    }
  };

  if (!student) return <p className="p-6">Loading student data...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-md rounded space-y-4">
      <h2 className="text-2xl font-bold mb-4">Student Details</h2>

      {/* First Name */}
      <div>
        <label className="block font-semibold">First Name</label>
        <input
          type="text"
          name="firstName"
          value={student.firstName}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
        {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName}</p>}
      </div>

      {/* Last Name */}
      <div>
        <label className="block font-semibold">Last Name</label>
        <input
          type="text"
          name="lastName"
          value={student.lastName}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
        {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName}</p>}
      </div>

      {/* Gender */}
      <div>
        <label className="block font-semibold">Gender</label>
        <input
          type="text"
          name="gender"
          value={student.gender}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block font-semibold">Email</label>
        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
      </div>

      {/* Age */}
      <div>
        <label className="block font-semibold">Age</label>
        <input
          type="number"
          name="age"
          value={student.age}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      {/* GPA */}
      <div>
        <label className="block font-semibold">GPA</label>
        <input
          type="number"
          step="0.01"
          name="gpa"
          value={student.gpa}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      {/* Course */}
      <div>
        <label className="block font-semibold">Course</label>
        <input
          type="text"
          name="course"
          value={student.course}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      {/* Place of Residence */}
      <div>
        <label className="block font-semibold">Place of Residence</label>
        <input
          type="text"
          name="placeOfResidence"
          value={student.placeOfResidence}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      {/* Bio */}
      <div>
        <label className="block font-semibold">Bio</label>
        <textarea
          name="bio"
          value={student.bio}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          rows={3}
        />
      </div>

      {/* Vacation Destination */}
      <div>
        <label className="block font-semibold">Vacation Destination</label>
        <input
          type="text"
          name="vacationDestination"
          value={student.vacationDestination}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      {/* Buttons */}
      <div className="flex space-x-4 mt-4">
        <button
          onClick={handleUpdate}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Update
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Delete
        </button>
      </div>

      <ToastContainer />
    </div>
  );
}
