import { useState, useRef, useEffect } from 'react';
import { CATEGORIES } from '../categories';

export default function ExpenseForm({ initial, onSubmit, buttonText }) {
  const [form, setForm] = useState({
    title: '', amount: '', category: 'Food',
    date: new Date().toISOString().slice(0, 10), note: '', ...initial,
  });
  const [error, setError] = useState('');
  const titleRef = useRef();

  useEffect(() => { titleRef.current.focus(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Please enter a title');
    if (!(Number(form.amount) > 0)) return setError('Amount must be greater than 0');
    try {
      setError('');
      await onSubmit({ ...form, amount: Number(form.amount) });
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}
      <label>Title
        <input ref={titleRef} name="title" value={form.title} onChange={handleChange} placeholder="e.g. Lunch" />
      </label>
      <label>Amount (₹)
        <input name="amount" type="number" step="0.01" value={form.amount} onChange={handleChange} />
      </label>
      <label>Category
        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Date
        <input name="date" type="date" value={form.date} onChange={handleChange} />
      </label>
      <label>Note (optional)
        <input name="note" value={form.note} onChange={handleChange} />
      </label>
      <button className="btn">{buttonText}</button>
    </form>
  );
}