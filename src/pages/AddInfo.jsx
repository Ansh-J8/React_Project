import { useState } from "react";

function Addinfo() {
  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    department: "",
    year: ""
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);

    try {
      const response = await fetch("http://localhost:5000/addstudent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (response.ok) {
        alert("✅ Student Added Successfully!");
        setFormData({
          name: "",
          rollNo: "",
          department: "",
          year: ""
        });
      } else {
        alert("❌ Error: " + data.message);
      }
    } catch (error) {
      console.error("Error adding student:", error);
      alert("❌ Failed to connect to server");
    }
  }

  return (
    <>
      <form className="addinfo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="rollNo"
          placeholder="Roll Number"
          value={formData.rollNo}
          onChange={handleChange}
        />
        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
        />
        <input
          type="text"
          name="year"
          placeholder="Year"
          value={formData.year}
          onChange={handleChange}
        />
        <button type="submit">Add Student</button>
      </form>
    </>
  );
}

export default Addinfo;
