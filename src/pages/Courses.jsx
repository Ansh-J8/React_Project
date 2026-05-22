function Courses() {

  const courses = [
    "Programming in C",
    "Python Programming",
    "Data Structures",
    "Web Development",
    "UI/UX Design",
    "Database Management System",
    "Operating Systems",
    "Java Programming",
    "Software Engineering"
  ];

  return (
    <div className="courses">

      <h1>Computer Science & Design </h1>

      <div className="course-list">

        {courses.map((course, index) => (
          <div className="course-card" key={index}>
            <h3>{course}</h3>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Courses;