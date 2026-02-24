import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClass =
    "block px-4 py-2 rounded hover:bg-blue-100 transition";

  return (
    <aside className="w-64 bg-white shadow-md p-4">
      <h2 className="text-xl font-bold mb-6">Library System</h2>

      <nav className="space-y-2">
        <NavLink to="/" className={linkClass}>
          Dashboard
        </NavLink>

        <NavLink to="/members" className={linkClass}>
          Members
        </NavLink>

        <NavLink to="/books" className={linkClass}>
          Books
        </NavLink>

        <NavLink to="/trackbooks" className={linkClass}>
          Track Books
        </NavLink>

        <NavLink to="/transactions" className={linkClass}>
          Transactions
        </NavLink>

        <NavLink to="/reports" className={linkClass}>
          Reports
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;