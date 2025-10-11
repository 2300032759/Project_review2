import { useEffect, useState } from "react";
import axios from "axios";
import "./Account.css";

function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newAccount, setNewAccount] = useState({
    type: "SAVINGS",
    initialDeposit: "",
  });

  // Fetch accounts
  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:9091/api/accounts", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setAccounts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching accounts:", err);
        setError("⚠️ Failed to load accounts. Please try again later.");
        setLoading(false);
      });
  }, []);

  // Format ₹ currency
  const formatCurrency = (amount) => {
    if (isNaN(amount)) return amount;
    return `₹${Number(amount).toLocaleString("en-IN")}`;
  };

  // Handle new account input
  const handleChange = (e) => {
    setNewAccount({ ...newAccount, [e.target.name]: e.target.value });
  };

  // Submit new account request
  const handleOpenAccount = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    axios
      .post("http://localhost:9091/api/accounts", newAccount, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        alert("✅ Account created successfully!");
        setAccounts([...accounts, res.data]); // add new account to list
        setShowForm(false);
        setNewAccount({ type: "SAVINGS", initialDeposit: "" });
      })
      .catch((err) => {
        console.error("Error creating account:", err);
        alert("❌ Failed to open account. Try again.");
      });
  };

  return (
    <div className="accounts container mt-5">
      <h2 className="mb-4 text-primary">Your Accounts</h2>

      {/* Show errors */}
      {loading && <p className="text-muted">Loading accounts...</p>}
      {error && <p className="text-danger">{error}</p>}

      {/* No accounts */}
      {!loading && !error && accounts.length === 0 && (
        <p className="text-muted">No accounts found.</p>
      )}

      {/* Accounts table */}
      {!loading && accounts.length > 0 && (
        <table className="table table-bordered shadow-sm">
          <thead className="table-light">
            <tr>
              <th>Account Number</th>
              <th>Type</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((acc) => (
              <tr key={acc.accountNumber}>
                <td>{acc.accountNumber}</td>
                <td>{acc.type}</td>
                <td>{formatCurrency(acc.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Open new account toggle */}
      <div className="mt-4">
        <button
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "➕ Open New Account"}
        </button>
      </div>

      {/* Open account form */}
      {showForm && (
        <form
          className="card card-body shadow-sm mt-3"
          onSubmit={handleOpenAccount}
        >
          <div className="mb-3">
            <label className="form-label">Account Type</label>
            <select
              className="form-select"
              name="type"
              value={newAccount.type}
              onChange={handleChange}
            >
              <option value="SAVINGS">Savings</option>
              <option value="CURRENT">Current</option>
              <option value="FD">Fixed Deposit</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Initial Deposit</label>
            <input
              type="number"
              className="form-control"
              name="initialDeposit"
              value={newAccount.initialDeposit}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Open Account
          </button>
        </form>
      )}
    </div>
  );
}

export default Accounts;
