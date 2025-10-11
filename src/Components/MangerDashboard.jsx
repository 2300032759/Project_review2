import React from "react";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", transactions: 120 },
  { name: "Feb", transactions: 200 },
  { name: "Mar", transactions: 180 },
  { name: "Apr", transactions: 250 },
];

export default function ManagerDashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-blue-800 text-white p-6 flex flex-col gap-4">
        <h2 className="text-2xl font-bold mb-6">Manager Panel</h2>
        <button onClick={() => navigate("/manager-dashboard")} className="text-left hover:bg-blue-600 p-2 rounded">
          📊 Dashboard
        </button>
        <button onClick={() => navigate("/manage-users")} className="text-left hover:bg-blue-600 p-2 rounded">
          👤 Manage Users
        </button>
        <button onClick={() => navigate("/manage-accounts")} className="text-left hover:bg-blue-600 p-2 rounded">
          💰 Manage Accounts
        </button>
        <button onClick={() => navigate("/transactions")} className="text-left hover:bg-blue-600 p-2 rounded">
          🧾 Transactions
        </button>
        <button onClick={() => navigate("/reports")} className="text-left hover:bg-blue-600 p-2 rounded">
          📑 Reports
        </button>
        <button onClick={() => navigate("/")} className="mt-auto bg-red-600 hover:bg-red-700 p-2 rounded">
          🚪 Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Welcome, Manager 👋</h1>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-blue-600">1,245</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">Total Accounts</h3>
            <p className="text-3xl font-bold text-green-600">850</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">Total Transactions</h3>
            <p className="text-3xl font-bold text-purple-600">4,320</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow h-96">
          <h3 className="text-xl font-semibold mb-4">Monthly Transactions</h3>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="transactions" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
