import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { addStudent, getStudents } from "../utils/localStorage";
import { v4 as uuidv4 } from "uuid"; // generate unique IDs
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddStudent() {
  const navigate = useNavigate();
  const [student, setStudent] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    email: "",
    age: "",
    gpa: "",
    course: "",
    placeOfResidence: "",
    bio: "",
    vacationDestination: "",
  });

  const [countries, setCountries] = useState([]);
  const [errors, setErrors] = useState({});

  // Fetch countries for vacation dropdown
  useEffect(() => {
    axios
      .get("https://restcountries.com/v3.1/all?fields=name")
      .then((res) => {
        const countryNames = res.data.map((c) => c.name.common).sort();
        setCountries(countryNames);
      })
      .catch((err) => console.error("Error fetching countries:", err));
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!student.firstName) newErrors.firstName = "First name required";
    if (!student.lastName) newErrors.lastName = "Last name required";
    if (!student.email) newErrors.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(student.email)) newErrors.email = "Invalid email";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newStudent = { ...student, id: uuidv4() };
    addStudent(newStudent);
    toast.success("Student added successfully!");
    navigate("/"); // redirect to dashboard
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow-md rounded">
      <h2 className="text-2xl font-bold mb-4">Add Student</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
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

        <div>
          <label className="block font-semibold">Gender</label>
          <select
            name="gender"
            value={student.gender}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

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

        <div>
          <label className="block font-semibold">Bio</label>
          <textarea
            name="bio"
            value={student.bio}
            onChange={handleChange}
            rows={3}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-semibold">Vacation Destination</label>
          <select
            name="vacationDestination"
            value={student.vacationDestination}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">Select a country</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add Student
        </button>
      </form>

      <ToastContainer />
    </div>
  );
}
