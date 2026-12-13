import { useEffect, useState } from 'react';
import { money } from '../categories';

export default function About() {
  const [summary, setSummary] = useState([]);

  // Fetch API (Unit 3): loads the category summary from the backend
  useEffect(() => {
    fetch('http://localhost:5000/api/expenses/summary')
      .then((res) => res.json())
      .then((data) => setSummary(data))
      .catch(() => setSummary([]));
  }, []);

  return (
    <>
      <div className="card">
        <h2>About</h2>
        <p>Expense Tracker is a MERN stack application to record, edit, filter and analyse daily expenses.</p>
        <p>
          <strong>Frontend:</strong> React, React Router, Hooks, Context API, Axios<br />
          <strong>Backend:</strong> Node.js, Express.js<br />
          <strong>Database:</strong> MongoDB with Mongoose
        </p>
      </div>
      <div className="card">
        <h3>Category Summary (loaded with Fetch API)</h3>
        {summary.length === 0
          ? <p className="muted">No data yet.</p>
          : summary.map((s) => (
              <p key={s._id}>{s._id}: {money(s.total)} ({s.count} entries)</p>
            ))}
      </div>
    </>
  );
}