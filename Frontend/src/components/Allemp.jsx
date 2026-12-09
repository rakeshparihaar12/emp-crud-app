import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Allemp() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get('https://emp-crud-app.onrender.com/api/employees');
        setEmployees(res.data);
      } catch (error) {
        console.error('Error fetching employees:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await axios.delete(`https://emp-crud-app.onrender.com/api/employees/${id}`);
      setEmployees(employees.filter((emp) => emp._id !== id));
    } catch (error) {
      alert('Failed to delete employee');
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-slate-600">Loading employees...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto my-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">All Employees</h2>
        <Link
          to="/create"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition"
        >
          + Add Employee
        </Link>
      </div>

      {employees.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center text-slate-500">
          No employees found. Click "+ Add Employee" to create one.
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-md border border-slate-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700 text-sm uppercase border-b border-slate-200">
                <th className="py-3.5 px-4">Name</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Phone</th>
                <th className="py-3.5 px-4">Age</th>
                <th className="py-3.5 px-4">Salary</th>
                <th className="py-3.5 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
              {employees.map((emp) => (
                <tr key={emp._id} className="hover:bg-slate-50 transition">
                  <td className="py-3.5 px-4 font-medium text-slate-900">{emp.name}</td>
                  <td className="py-3.5 px-4">{emp.email}</td>
                  <td className="py-3.5 px-4">{emp.phone}</td>
                  <td className="py-3.5 px-4">{emp.age}</td>
                  <td className="py-3.5 px-4">₹{Number(emp.salary).toLocaleString()}</td>
                  <td className="py-3.5 px-4 flex justify-center gap-2">
                    <Link
                      to={`/edit/${emp._id}`}
                      className="bg-amber-500 text-white px-3 py-1.5 rounded hover:bg-amber-600 transition text-xs font-semibold"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(emp._id)}
                      className="bg-rose-600 text-white px-3 py-1.5 rounded hover:bg-rose-700 transition text-xs font-semibold cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
