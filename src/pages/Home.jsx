import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

  return (
    <section className="home" >
      <h1>Student Management System</h1>

      <p>
        Manage student records, attendance, and performance easily.
      </p>

      <button type="" onClick={() => navigate("/AddInfo")} >Get Started</button>
    </section>
  );
}

export default Home;