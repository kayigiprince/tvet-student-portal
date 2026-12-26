import { useState } from 'react';
import './App.css';

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Prince Kayigi', trade: 'Software Development L5', math: 92, coding: 95 },
    { id: 2, name: 'Aline Uwase', trade: 'Software Development L5', math: 88, coding: 91 },
    { id: 3, name: 'Jean Bosco Mugisha', trade: 'Networking L5', math: 74, coding: 78 },
  ]);

  const [name, setName] = useState('');
  const [trade, setTrade] = useState('Software Development L5');
  const [math, setMath] = useState('');
  const [coding, setCoding] = useState('');
  const [search, setSearch] = useState('');

  const addStudent = (e) => {
    e.preventDefault();
    if (!name || !math || !coding) return;
    const newStudent = {
      id: Date.now(),
      name,
      trade,
      math: Number(math),
      coding: Number(coding),
    };
    setStudents([...students, newStudent]);
    setName('');
    setMath('');
    setCoding('');
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header>
        <h1>Rwanda TVET Level 5 Portal</h1>
        <p>Student Competency & Marks Management System</p>
      </header>

      <form className="card form-grid" onSubmit={addStudent}>
        <input
          type="text"
          placeholder="Student Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select value={trade} onChange={(e) => setTrade(e.target.value)}>
          <option value="Software Development L5">Software Development L5</option>
          <option value="Networking & Internet L5">Networking & Internet L5</option>
          <option value="Multimedia Production L5">Multimedia Production L5</option>
        </select>
        <input
          type="number"
          placeholder="Math Marks (%)"
          min="0"
          max="100"
          value={math}
          onChange={(e) => setMath(e.target.value)}
        />
        <input
          type="number"
          placeholder="Core Module Marks (%)"
          min="0"
          max="100"
          value={coding}
          onChange={(e) => setCoding(e.target.value)}
        />
        <button type="submit">Add Student</button>
      </form>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search student by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Trade</th>
              <th>Math</th>
              <th>Core</th>
              <th>Average</th>
              <th>RTB Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((s) => {
              const avg = ((s.math + s.coding) / 2).toFixed(1);
              const isCompetent = avg >= 80;
              return (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.trade}</td>
                  <td>{s.math}%</td>
                  <td>{s.coding}%</td>
                  <td><strong>{avg}%</strong></td>
                  <td>
                    <span className={isCompetent ? 'badge pass' : 'badge fail'}>
                      {isCompetent ? 'Competent' : 'Not Yet Competent'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
