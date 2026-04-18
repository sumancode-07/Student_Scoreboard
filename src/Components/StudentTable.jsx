import StudentRow from './StudentRow';

const StudentTable = ({ students, onUpdate }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>NAME</th>
          <th>SCORE</th>
          <th>STATUS</th>
          <th>UPDATE</th>
        </tr>
      </thead>
      <tbody>
        {students.map(student => (
          <StudentRow 
            key={student.id} 
            student={student} 
            onUpdate={onUpdate} 
          />
        ))}
      </tbody>
    </table>
  );
};
export default StudentTable; 