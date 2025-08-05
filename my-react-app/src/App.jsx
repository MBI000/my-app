import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');

  const balance = transactions.reduce((acc, curr) => acc + curr.amount, 0);

  const addTransaction = (e) => {
    e.preventDefault();
    if (text.trim() && amount) {
      const newTransaction = {
        id: Date.now(),
        text,
        amount: +amount
      };
      setTransactions([...transactions, newTransaction]);
      setText('');
      setAmount('');
    }
  };

  return (
    <div className="financial-app">
      <h1>Personal Finance Tracker</h1>
      
      <div className="balance-container">
        <h2>Current Balance</h2>
        <div className="balance-amount">${balance.toFixed(2)}</div>
      </div>

      <div className="transaction-form">
        <h3>Add New Transaction</h3>
        <form onSubmit={addTransaction}>
          <div className="form-control">
            <label>Description</label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter description..."
            />
          </div>
          <div className="form-control">
            <label>Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount..."
            />
            <small>(positive = income, negative = expense)</small>
          </div>
          <button className="btn">Add Transaction</button>
        </form>
      </div>

      <div className="transaction-list">
        <h3>Transaction History</h3>
        <ul>
          {transactions.map(transaction => (
            <li key={transaction.id} className={transaction.amount < 0 ? 'expense' : 'income'}>
              <span>{transaction.text}</span>
              <span>${Math.abs(transaction.amount).toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
