import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("http://localhost:9091/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // ✅ Save token
        localStorage.setItem("token", data.token);

        // ✅ Save user info (from API or fallback to email)
        const userInfo = data.user || { email: email, name: "User" };
        localStorage.setItem("user", JSON.stringify(userInfo));

        alert("✅ Login successful!");
        navigate("/dashboard");
      } else {
        setErrorMessage(data.message || "❌ Invalid email or password");
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMessage("⚠️ Server not responding. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-container d-flex flex-column min-vh-100">
      <div className="container-fluid flex-grow-1">
        <div className="row h-100">
          {/* Left side image */}
          <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-light">
            <img
              src={`${import.meta.env.BASE_URL}loginpageimage.jpg`}
              alt="Banking illustration"
              className="img-fluid p-4"
            />
          </div>

          {/* Right side login form */}
          <div className="col-md-6 d-flex align-items-center justify-content-center">
            <div className="card shadow p-4 w-75">
              <h2 className="text-center mb-4">🔐 Login</h2>
              <form onSubmit={handleSubmit}>
                {/* Email */}
                <div className="mb-3">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? "🔄 Logging in..." : "Login"}
                </button>
              </form>

              {/* Error */}
              {errorMessage && (
                <div className="alert alert-danger mt-3" role="alert">
                  {errorMessage}
                </div>
              )}

              {/* Signup Link */}
              <div className="text-center mt-3">
                <p>
                  Don’t have an account?{" "}
                  <Link to="/signup" className="fw-bold">
                    Signup here
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
