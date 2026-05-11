import { useState } from 'react';

function App() {
  const [listTugas] = useState([
    "React 1",
    "React 2",
    "React 3"]);

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
        <h2>Tugas React Nony Zeina</h2>
        <p>Kelas: XI RPL 1</p>
        <hr />
        
        <h4>Daftar Progress:</h4>
        <ul>
          {listTugas.map((tugas, index) => (
            <li key={index}>{tugas}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;