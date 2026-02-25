import { Link, useNavigate } from "react-router-dom";

export default function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/");
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-64 h-screen bg-gray-900 text-white p-5">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>

        <ul className="space-y-4">
          <li>
            <Link to="/admin/dashboard" className="hover:text-gray-400">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/admin/users" className="hover:text-gray-400">
              Manage Users
            </Link>
          </li>
          <li>
            <Link to="/admin/settings" className="hover:text-gray-400">
              Settings
            </Link>
          </li>
        </ul>

        <button
          onClick={handleLogout}
          className="mt-10 bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Page Content */}
      <div className="flex-1 p-10 bg-gray-100">
        <h1 className="text-3xl font-bold">Admin Dashboard Content</h1>
      </div>
    </div>
  );
}
