import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../App.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isManager, setIsManager] = useState(false);

  // ✅ Watch for login/logout and detect manager
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user"));
      setIsAuthenticated(!!token);

      // If user object exists and role = manager (customize if needed)
      if (user && user.role === "MANAGER") {
        setIsManager(true);
      } else {
        setIsManager(false);
      }
    };

    checkAuth();
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setIsManager(false);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold text-primary" to="/">
          Banking System
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            {/* 🚪 When not logged in */}
            {!isAuthenticated ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    User Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/signup">
                    Signup
                  </Link>
                </li>

                {/* 🧑‍💼 Manager login link */}
                <li className="nav-item">
                  <Link className="nav-link text-danger" to="/manager-login">
                    Manager Login
                  </Link>
                </li>
              </>
            ) : (
              <>
                {/* 🧑‍💼 Manager-specific Navbar */}
                {isManager ? (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/manager-dashboard">
                        Manager Dashboard
                      </Link>
                    </li>
                    <li className="nav-item">
                      <button
                        className="btn btn-outline-danger ms-3"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    {/* 👤 Normal user navbar */}
                    <li className="nav-item">
                      <Link className="nav-link" to="/dashboard">
                        Dashboard
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/accounts">
                        Accounts
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/transactions">
                        Transactions
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/transfer">
                        Transfer Funds
                      </Link>
                    </li>

                    {/* ✅ User Dropdown */}
                    <li
                      className="nav-item dropdown"
                      style={{ cursor: "pointer" }}
                    >
                      <img
                        src="user1.jpeg"
                        alt="user-icon"
                        className="navbar-user-icon"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                      />
                      {dropdownOpen && (
                        <div className="dropdown-menu dropdown-menu-end show">
                          <button
                            className="dropdown-item"
                            onClick={() => {
                              navigate("/profile");
                              setDropdownOpen(false);
                            }}
                          >
                            Profile
                          </button>
                          <button
                            className="dropdown-item"
                            onClick={handleLogout}
                          >
                            Logout
                          </button>
                        </div>
                      )}
                    </li>
                  </>
                )}
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
