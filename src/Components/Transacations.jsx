import { useEffect, useState } from "react";
import axios from "axios";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    type: "",
    minAmount: "",
    maxAmount: ""
  });
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get("http://localhost:9091/api/transactions", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setTransactions(res.data);
    } catch (err) {
      console.error("Error fetching transactions:", err);
    }
  };

  // ✅ Apply filters
  const applyFilters = async () => {
    try {
      const res = await axios.get("http://localhost:9091/api/transactions/filter", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        params: filters,
      });
      setTransactions(res.data);
    } catch (err) {
      console.error("Error filtering transactions:", err);
    }
  };

  // ✅ Download PDF/Excel
  const downloadFile = async (type) => {
    try {
      const res = await axios.get(`http://localhost:9091/api/transactions/download/${type}`, {
        responseType: "blob",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        type === "pdf" ? "transactions.pdf" : "transactions.xlsx"
      );
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      console.error(`Error downloading ${type}:`, err);
    }
  };

  // ✅ Search
  const filteredTransactions = transactions.filter((t) =>
    search === "" ? true : t.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h2>Recent Transactions</h2>

      {/* 🔹 Filters */}
      <div className="d-flex gap-2 mb-3">
        <input
          type="date"
          onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
        />
        <input
          type="date"
          onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
        />
        <select
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
        >
          <option value="">All Types</option>
          <option value="DEPOSIT">Deposit</option>
          <option value="WITHDRAW">Withdraw</option>
          <option value="TRANSFER">Transfer</option>
        </select>
        <input
          type="number"
          placeholder="Min Amount"
          onChange={(e) => setFilters({ ...filters, minAmount: e.target.value })}
        />
        <input
          type="number"
          placeholder="Max Amount"
          onChange={(e) => setFilters({ ...filters, maxAmount: e.target.value })}
        />
        <button className="btn btn-primary" onClick={applyFilters}>
          Apply
        </button>
      </div>

      {/* 🔹 Search */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by type"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* 🔹 Download */}
      <div className="mb-3">
        <button
          className="btn btn-outline-danger me-2"
          onClick={() => downloadFile("pdf")}
        >
          Download PDF
        </button>
        <button
          className="btn btn-outline-success"
          onClick={() => downloadFile("excel")}
        >
          Download Excel
        </button>
      </div>

      {/* 🔹 Transactions Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Type</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.date}</td>
                <td>{t.type}</td>
                <td>${t.amount}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Transactions;
