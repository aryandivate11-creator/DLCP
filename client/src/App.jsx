import { BrowserRouter } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout"
import Navbar from "./components/layout/Navbar"
import AppRoutes from "./routes/AppRoutes"
import { AuthProvider } from "./context/AuthContext"

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppLayout>
          <Navbar />
          <main className="p-6">
            <AppRoutes />
          </main>
        </AppLayout>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
