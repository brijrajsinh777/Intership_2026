import AuthPage from "./AuthPage";
import { Routes, Route } from "react-router-dom";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <Routes>
      {/* Login Page */}
      <Route path="/" element={<AuthPage />} />

      {/* User Routes */}
      <Route path="/user/dashboard" element={<UserDashboard />} />

      {/* Admin Routes */}
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;