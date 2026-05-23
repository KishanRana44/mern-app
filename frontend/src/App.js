import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: ""
  });

  const [editId, setEditId] = useState(null);


  // GET DATA
  const getStudents = async () => {
    const res = await axios.get("http://localhost:5000/students");

    setStudents(res.data);
  };

  useEffect(() => {
    getStudents();
  }, []);


  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


  // ADD STUDENT
  const addStudent = async () => {

    if (!formData.name || !formData.age || !formData.course) {
      alert("Fill all fields");
      return;
    }

    await axios.post(
      "http://localhost:5000/students",
      formData
    );

    getStudents();

    setFormData({
      name: "",
      age: "",
      course: ""
    });
  };


  // DELETE
  const deleteStudent = async (id) => {

    await axios.delete(
      `http://localhost:5000/students/${id}`
    );

    getStudents();
  };


  // EDIT
  const editStudent = (student) => {

    setFormData({
      name: student.name,
      age: student.age,
      course: student.course
    });

    setEditId(student._id);
  };


  // UPDATE
  const updateStudent = async () => {

    await axios.put(
      `http://localhost:5000/students/${editId}`,
      formData
    );

    getStudents();

    setEditId(null);

    setFormData({
      name: "",
      age: "",
      course: ""
    });
  };


  return (
    <div style={{ padding: "20px" }}>

      <h1>MERN CRUD App</h1>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={formData.age}
        onChange={handleChange}
      />

      <input
        type="text"
        name="course"
        placeholder="Course"
        value={formData.course}
        onChange={handleChange}
      />

      {
        editId ? (
          <button onClick={updateStudent}>
            Update
          </button>
        ) : (
          <button onClick={addStudent}>
            Add
          </button>
        )
      }

      <hr />

      {
        students.map((student) => (
          <div key={student._id}>

            <h3>{student.name}</h3>

            <p>Age: {student.age}</p>

            <p>Course: {student.course}</p>

            <button onClick={() => editStudent(student)}>
              Edit
            </button>

            <button onClick={() => deleteStudent(student._id)}>
              Delete
            </button>

            <hr />
          </div>
        ))
      }

    </div>
  );
}

export default App;