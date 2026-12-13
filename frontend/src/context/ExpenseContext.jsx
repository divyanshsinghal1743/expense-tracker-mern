import { createContext, useContext, useReducer, useEffect, useCallback, useMemo } from 'react';
import api from '../api';

const ExpenseContext = createContext();

function reducer(state, a) {
  switch (a.type) {
    case 'LOAD': return { ...state, expenses: a.payload, loading: false, error: '' };
    case 'ADD': return { ...state, expenses: [a.payload, ...state.expenses] };
    case 'UPDATE': return { ...state, expenses: state.expenses.map((e) => (e._id === a.payload._id ? a.payload : e)) };
    case 'DELETE': return { ...state, expenses: state.expenses.filter((e) => e._id !== a.payload) };
    case 'ERROR': return { ...state, loading: false, error: a.payload };
    default: return state;
  }
}

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { expenses: [], loading: true, error: '' });

  useEffect(() => {
    api.get('/expenses')
      .then((res) => dispatch({ type: 'LOAD', payload: res.data }))
      .catch(() => dispatch({ type: 'ERROR', payload: 'Cannot connect to server. Is the backend running?' }));
  }, []);

  const addExpense = useCallback(async (data) => {
    const res = await api.post('/expenses', data);
    dispatch({ type: 'ADD', payload: res.data });
  }, []);

  const updateExpense = useCallback(async (id, data) => {
    const res = await api.put(`/expenses/${id}`, data);
    dispatch({ type: 'UPDATE', payload: res.data });
  }, []);

  const deleteExpense = useCallback(async (id) => {
    await api.delete(`/expenses/${id}`);
    dispatch({ type: 'DELETE', payload: id });
  }, []);

  const total = useMemo(() => state.expenses.reduce((s, e) => s + e.amount, 0), [state.expenses]);

  return (
    <ExpenseContext.Provider value={{ ...state, total, addExpense, updateExpense, deleteExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export const useExpenses = () => useContext(ExpenseContext);