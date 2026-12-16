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
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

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


  function handleSearchChange(event) {
    setSearchText(event.target.value);
  }


  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.title.toLowerCase().includes(searchText.toLowerCase());

    const matchesCategory = selectedCategory === "" || expense.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const total = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);


  function handleCategoryChange(event) {
    setSelectedCategory(event.target.value);
  }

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

              <input value={searchText} onChange={handleSearchChange} type="text" placeholder="Search expenses..." />

              <select value={selectedCategory} onChange={handleCategoryChange}>
                <option value="">All categories</option>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Bills">Bills</option>
              </select>

              {!isLoading && !error && filteredExpenses.length === 0 && <p>No expenses yet</p>}
              {!isLoading && !error && filteredExpenses.map((expense) => (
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