import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./Components/AuthContext";
import Home from "./Components/Home";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Dashboard from "./Components/DashBoard";
import Accounts from "./Components/Account";
import Transactions from "./Components/Transacations";
import TransferFunds from "./Components/Transferfunds";
import ProtectedRoute from "./Components/ProtectedRoute";
import Navbar from "./Components/Navbar";
import Profile from "./Components/Profile";

// 🧑‍💼 Import Manager Components (using your existing filenames)
import Mangerlogin from "./Components/Mangerlogin";
import MangerDashboard from "./Components/MangerDashboard";

function App() {
  return (
    <AuthProvider>
      <Router basename="/OnlineBankingSystem">
        <Navbar />
        <div className="container mt-4">
          <Routes>
            {/* 🏠 User Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/accounts"
              element={
                <ProtectedRoute>
                  <Accounts />
                </ProtectedRoute>
              }
            />
            <Route
              path="/transactions"
              element={
                <ProtectedRoute>
                  <Transactions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/transfer"
              element={
                <ProtectedRoute>
                  <TransferFunds />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            {/* 🧑‍💼 Manager Routes */}
            <Route path="/manager-login" element={<Mangerlogin />} />
            <Route
              path="/manager-dashboard"
              element={
                <ProtectedRoute>
                  <MangerDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
