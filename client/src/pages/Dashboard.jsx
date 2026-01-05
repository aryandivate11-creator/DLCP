import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">
        Dashboard
      </h2>

      <p className="text-zinc-400">
        Logged in as: <span className="text-white">{user.role}</span>
      </p>

      {user.role === "STUDENT" && (
        <div className="p-4 bg-zinc-800 rounded">
          🎓 View your certificate & profile
        </div>
      )}

      {user.role === "CLERK" && (
        <div className="p-4 bg-zinc-800 rounded">
          🗂 Enter & edit student records
        </div>
      )}

      {user.role === "ADMIN" && (
        <div className="p-4 bg-zinc-800 rounded">
          ✅ Approve & generate certificates
        </div>
      )}
    </div>
  );
};

export default Dashboard;
