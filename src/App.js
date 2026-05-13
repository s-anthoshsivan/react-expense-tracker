import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [editId, setEditId] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("expenses"));
    if (storedData) setExpenses(storedData);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Add / Update expense
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text || !amount) return;

    if (editId) {
      // Update
      const updated = expenses.map((item) =>
        item.id === editId
          ? { ...item, text, amount: Number(amount) }
          : item
      );
      setExpenses(updated);
      setEditId(null);
    } else {
      // Add
      const newExpense = {
        id: Date.now(),
        text,
        amount: Number(amount),
      };
      setExpenses([...expenses, newExpense]);
    }

    setText("");
    setAmount("");
  };

  // Delete
  const deleteExpense = (id) => {
    const filtered = expenses.filter((item) => item.id !== id);
    setExpenses(filtered);
  };

  // Edit
  const editExpense = (item) => {
    setText(item.text);
    setAmount(item.amount);
    setEditId(item.id);
  };

  // Total
  const total = expenses.reduce((acc, item) => acc + item.amount, 0);

  return (
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Expense name"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* TOTAL */}
      <h2>Total: ₹{total}</h2>

      {/* LIST */}
      <ul>
        {expenses.map((item) => (
          <li key={item.id}>
            <span>
              {item.text} - ₹{item.amount}
            </span>

            <div>
              <button onClick={() => editExpense(item)}>Edit</button>
              <button onClick={() => deleteExpense(item.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;