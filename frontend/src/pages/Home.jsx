import { useSearchParams } from 'react-router-dom';
import { useExpenses } from '../context/ExpenseContext';
import ExpenseItem from '../components/ExpenseItem';
import { CATEGORIES, money } from '../categories';

export default function Home() {
  const { expenses, loading, error, total, deleteExpense } = useExpenses();
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';

  const list = category ? expenses.filter((e) => e.category === category) : expenses;
  const filteredTotal = list.reduce((s, e) => s + e.amount, 0);
  const byCat = CATEGORIES
    .map((c) => ({ c, sum: expenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0) }))
    .filter((x) => x.sum > 0);

  if (loading) return <p>Loading expenses...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <>
      <div className="stats">
        <div className="card stat"><span className="muted">Total Spent</span><h1>{money(total)}</h1></div>
        <div className="card stat"><span className="muted">Entries</span><h1>{expenses.length}</h1></div>
      </div>

      {byCat.length > 0 && (
        <div className="card">
          <h3>Spending by Category</h3>
          {byCat.map(({ c, sum }) => (
            <div key={c} className="bar-row">
              <span>{c}</span>
              <div className="bar"><div style={{ width: `${(sum / total) * 100}%` }} /></div>
              <span>{money(sum)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="filter">
        <h3>Expenses {category && `– ${category} (${money(filteredTotal)})`}</h3>
        <select value={category}
          onChange={(e) => setParams(e.target.value ? { category: e.target.value } : {})}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {list.length === 0
        ? <p className="muted">No expenses found. Add your first one!</p>
        : list.map((e) => <ExpenseItem key={e._id} expense={e} onDelete={deleteExpense} />)}
    </>
  );
}