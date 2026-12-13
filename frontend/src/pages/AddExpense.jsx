import { useNavigate } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm';
import { useExpenses } from '../context/ExpenseContext';

export default function AddExpense({ heading }) {
  const { addExpense } = useExpenses();
  const navigate = useNavigate();

  return (
    <>
      <h2>{heading}</h2>
      <ExpenseForm
        buttonText="Add Expense"
        onSubmit={async (d) => { await addExpense(d); navigate('/'); }}
      />
    </>
  );
}