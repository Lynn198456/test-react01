import { useState } from 'react'
import './App.css'

function App() {
  const [role, setRole]= useState('Products');
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  if (submitted) {
    return (
      <div className='Container'>
        <h1>You selected: {role}</h1>
      </div>
    );
  }

  return (
    <div className='Container'>
      <h1>Select Role</h1>
      <form onSubmit={handleSubmit}>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value='Products'>Products</option>
          <option value='Services'>Services</option>
          <option value='Both'>Both</option>
        </select>
        <button type='submit'>Submit</button>
      </form>
    </div>
  );

}


export default App
