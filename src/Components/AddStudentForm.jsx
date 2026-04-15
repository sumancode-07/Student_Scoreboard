import { useState } from 'react';

const AddStudentForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !score) return;
    onAdd(name, score);
    setName(''); // Form clear requirement
    setScore('');
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input 
        type="text" placeholder="STUDENT NAME" 
        value={name} onChange={(e) => setName(e.target.value)} 
      />
      <input 
        type="number" placeholder="SCORE (0-100)" 
        value={score} onChange={(e) => setScore(e.target.value)} 
      />
      <button type="submit">+ ADD</button>
    </form>
  );
};
export default AddStudentForm;