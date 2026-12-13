import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <nav className="nav">
        <h2>💰 Expense Tracker</h2>
        <div>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/add">Add Expense</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>
      </nav>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}