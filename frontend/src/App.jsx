import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';

const Home = lazy(() => import('./pages/Home'));
const AddExpense = lazy(() => import('./pages/AddExpense'));
const EditExpense = lazy(() => import('./pages/EditExpense'));
const About = lazy(() => import('./pages/About'));

export default function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="add" element={<AddExpense heading="Add a New Expense" />} />
          <Route path="edit/:id" element={<EditExpense />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<h3>404 - Page not found</h3>} />
        </Route>
      </Routes>
    </Suspense>
  );
}
