import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="h-16 bg-zinc-800 border-b border-zinc-700 flex items-center justify-between px-8">
      <span className="text-2xl font-bold text-orange-500">DLCP</span>

      {user && (
        <button
          onClick={handleLogout}
          className="text-lg text-zinc-300 hover:text-white"
        >
          Logout
        </button>
      )}
    </nav>
  );
};

export default Navbar;
