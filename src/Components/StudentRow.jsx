import { useState } from 'react';

const StudentRow = ({ student, onUpdate }) => {
  const [editValue, setEditValue] = useState(student.score);
  
  // Logic: Score >= 40 is PASS
  const isPass = student.score >= 40;

  return (
    <tr>
      <td>{student.name}</td>
      <td>{student.score}</td>
      <td className={isPass ? 'status-pass' : 'status-fail'}>
        {isPass ? '● PASS' : '■ FAIL'}
      </td>
      <td>
        <div className="update-box">
          <input 
            type="number" 
            value={editValue} 
            onChange={(e) => setEditValue(e.target.value)} 
          />
          <button onClick={() => onUpdate(student.id, editValue)}>SAVE</button>
        </div>
      </td>
    </tr>
  );
};
export default StudentRow;