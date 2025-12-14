import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminInventory from "./pages/AdminInventory";
import ProtectedRoute from "./routes/ProtectedRoute";
import Cart from "./pages/Cart";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <>
        <Routes>
          {/* Login */}
          <Route path="/" element={<Login />} />

          {/* Register */}
          <Route path="/register" element={<Register />} />

          {/* Cart */}
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          {/* User/Admin Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin Inventory */}
          <Route
            path="/admin/inventory"
            element={
              <ProtectedRoute>
                <AdminInventory />
              </ProtectedRoute>
            }
          />
        </Routes>

        {/* ✅ FOOTER FOR ALL PAGES */}
        <Footer />
      </>
    </BrowserRouter>
  );
}

export default App;
