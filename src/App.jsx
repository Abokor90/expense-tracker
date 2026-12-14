import { useState, useEffect } from "react";
import ExpenseItem from "./components/ExpenseItem";
import ExpenseForm from "./components/ExpenseForm";
import { Routes, Route } from "react-router-dom";
import NotFound from "./components/NotFound";
import ExpenseDetail from "./components/ExpenseDetail";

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

  function handleDeleteExpense(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  }

  useEffect(() => {
    document.title = "Expenses: " + expenses.length;
  }, [expenses]);

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div>
      <h1>Expense Tracker</h1>

      <Routes>
        <Route 
          path="/" 
          element={
            <div>
              <ExpenseForm onAddExpense={handleAddExpense}/>

              {isLoading && <p>Loading...</p>}
              {error && <p>{error}</p>}

              {!isLoading && !error && expenses.length === 0 && <p>No expenses yet</p>}
              {!isLoading && !error && expenses.map((expense) => (
                <ExpenseItem key={expense.id} id={expense.id} title={expense.title} amount={expense.amount} category={expense.category} date={expense.date} onDelete={handleDeleteExpense}/>
              ))}

              {!isLoading && !error && <p>Total: ${total}</p>}
            </div>
          }
      />
      <Route path="/expenses/:id" element={<ExpenseDetail expenses={expenses} isLoading={isLoading}/>} />
      
      <Route path="*" element={<NotFound />} />
      </Routes>
      
      
    </div>
  );
}

export default App;