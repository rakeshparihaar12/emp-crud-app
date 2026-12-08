import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold tracking-wide text-indigo-400">
          EmpManager
        </Link>
        <div className="space-x-6 text-sm font-medium">
          <Link to="/" className="hover:text-indigo-400 transition">Home</Link>
          <Link to="/create" className="hover:text-indigo-400 transition">Create Emp</Link>
          <Link to="/employees" className="hover:text-indigo-400 transition">All Emp</Link>
          <Link to="/login" className="hover:text-indigo-400 transition">Login</Link>
          <Link to="/signup" className="bg-indigo-600 px-3 py-1.5 rounded hover:bg-indigo-500 transition">
            Signup
          </Link>
        </div>
      </div>
    </nav>
  );
}
