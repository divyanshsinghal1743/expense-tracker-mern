import { Link } from 'react-router-dom';
import { money } from '../categories';

export default function ExpenseItem({ expense, onDelete }) {
  return (
    <div className="card item">
      <div>
        <strong>{expense.title}</strong> <span className="tag">{expense.category}</span>
        <div className="muted">
          {new Date(expense.date).toLocaleDateString('en-IN')}
          {expense.note && ` · ${expense.note}`}
        </div>
      </div>
      <div className="right">
        <strong className={expense.amount >= 1000 ? 'text-danger' : 'text-success'}>{money(expense.amount)}</strong>
        <div>
          <Link className="link" to={`/edit/${expense._id}`}>Edit</Link>
          <button className="link danger"
            onClick={() => window.confirm('Delete this expense?') && onDelete(expense._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}