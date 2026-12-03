import "./App.css";
import Profile from "./components/Profile";
import { students } from "./data/students";

function App() {
  return (
    <div className="container">
      <ul>
        <h2>Tələbələr</h2>
        {students.map((student) => (
          <Profile key={student.id} student={student} />
        ))}
      </ul>
    </div>
  );
}

export default App;
