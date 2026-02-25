import { Link, useNavigate } from "react-router-dom";

export default function UserNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">User Panel</h1>

      <div className="flex gap-6 items-center">
        <Link to="/user/dashboard" className="hover:text-gray-200">
          Dashboard
        </Link>
        <Link to="/user/profile" className="hover:text-gray-200">
          Profile
        </Link>

        <button
          onClick={handleLogout}
          className="bg-white text-blue-600 px-4 py-1 rounded-lg hover:bg-gray-200"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}