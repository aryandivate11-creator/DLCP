import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role) => {
    login("student@example.com",role);
    navigate("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-zinc-800 p-6 rounded-lg">
      <h2 className="text-xl font-semibold mb-6">Login</h2>

      <div className="space-y-3">
        <button
          onClick={() => handleLogin("STUDENT")}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
        >
          Login as Student
        </button>

        <button
          onClick={() => handleLogin("CLERK")}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded"
        >
          Login as Clerk
        </button>

        <button
          onClick={() => handleLogin("ADMIN")}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded"
        >
          Login as Admin
        </button>
      </div>
    </div>
  );
};

export default Login;