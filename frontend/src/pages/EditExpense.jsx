import { useParams, useNavigate } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm';
import { useExpenses } from '../context/ExpenseContext';

export default function EditExpense() {
  const { id } = useParams();
  const { expenses, loading, updateExpense } = useExpenses();
  const navigate = useNavigate();

  if (loading) return <p>Loading...</p>;
  const exp = expenses.find((e) => e._id === id);
  if (!exp) return <p className="error">Expense not found.</p>;

  return (
    <>
      <h2>Edit Expense</h2>
      <ExpenseForm
        buttonText="Save Changes"
        initial={{ ...exp, date: exp.date.slice(0, 10), note: exp.note || '' }}
        onSubmit={async (d) => { await updateExpense(id, d); navigate('/'); }}
      />
    </>
  );
}