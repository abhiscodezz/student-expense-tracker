import { useState } from "react";

const CATEGORIES = ["Food", "Transport", "Study", "Entertainment", "Other"];

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const addExpense = () => {
    if (!desc || !amount) return;
    setExpenses([...expenses, { desc, amount: parseFloat(amount), category, date: new Date().toLocaleDateString() }]);
    setDesc("");
    setAmount("");
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "Arial", padding: 20 }}>
      <h1 style={{ color: "#1F4E79" }}>Student Expense Tracker</h1>

      <div style={{ background: "#f0f4f8", padding: 20, borderRadius: 10, marginBottom: 20 }}>
        <input placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 10, borderRadius: 6, border: "1px solid #ccc" }} />
        <input placeholder="Amount (₹)" type="number" value={amount} onChange={e => setAmount(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 10, borderRadius: 6, border: "1px solid #ccc" }} />
        <select value={category} onChange={e => setCategory(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 10, borderRadius: 6, border: "1px solid #ccc" }}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <button onClick={addExpense}
          style={{ width: "100%", padding: 10, background: "#1F4E79", color: "white", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 16 }}>
          Add Expense
        </button>
      </div>

      <h2 style={{ color: "#1F4E79" }}>Total: ₹{total.toFixed(2)}</h2>

      {expenses.length === 0 && <p style={{ color: "#888" }}>No expenses added yet.</p>}

      {expenses.map((e, i) => (
        <div key={i} style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: 12, marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
          <div>
            <strong>{e.desc}</strong>
            <div style={{ fontSize: 13, color: "#666" }}>{e.category} • {e.date}</div>
          </div>
          <div style={{ fontSize: 18, fontWeight: "bold", color: "#1F4E79" }}>₹{e.amount}</div>
        </div>
      ))}
    </div>
  );
}