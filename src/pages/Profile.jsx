import { useEffect, useState } from "react";

function Profile() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch students from backend
  useEffect(() => {
    async function fetchStudents() {
      try {
        const response = await fetch("http://localhost:5000/students");
        const data = await response.json();
        setStudents(data);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStudents();
  }, []);

  return (
    <div className="profile-page">
      <h1>Profile Page</h1>

      {loading ? (
        <p>Loading students...</p>
      ) : students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <ul>
          {students.map((student) => (
            <li key={student._id}>
              <strong>{student.name}</strong> — Roll No: {student.rollNo}, Dept:{" "}
              {student.department}, Year: {student.year}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Profile;
