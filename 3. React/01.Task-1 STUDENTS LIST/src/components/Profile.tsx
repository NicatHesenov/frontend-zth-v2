import { type Student } from "../data/students";
interface ProfileProps {
  student: Student;
}
function Profile({ student }: ProfileProps) {
  return (
    <div>
      <li onClick={() => alert(student.name)} style={{ cursor: "pointer" }}>
        {student.name} - {student.age}
      </li>
    </div>
  );
}

export default Profile;
