import { useState, useEffect } from "react";
import ExpenseItem from "./components/ExpenseItem";
import ExpenseForm from "./components/ExpenseForm";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
   async function loadExpenses() {
    try {
      const response = await fetch("/expenses.json");

      if (!response.ok) {
        throw new Error("Could not load expenses");
      }

      const data = await response.json();
      setExpenses(data);
    } catch(err) {
      // setError(err.message);
      // console.log(err.message);

      setError("Could not load expenses. Please try again.")
    }
    
    setIsLoading(false);
   }

   loadExpenses();
  }, []);

  function handleAddExpense({ title, amount, category, date }) {
    const newExpense = {id: Date.now(), title: title, amount: amount, category: category, date: date }
    setExpenses([...expenses, newExpense]);
  }

  useEffect(() => {
    document.title = "Expenses: " + expenses.length;
  }, [expenses]);

  return (
    <div>
      <h1>Expense Tracker</h1>

      
      <ExpenseForm onAddExpense={handleAddExpense}/>

      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!isLoading && !error && expenses.length === 0 && <p>No expenses yet</p>}
      {!isLoading && !error && expenses.map((expense) => (
        <ExpenseItem key={expense.id} title={expense.title} amount={expense.amount} category={expense.category} date={expense.date}/>
      ))}
    </div>
  );
}

export default App;