import { Link, useParams } from "react-router-dom";

function ExpenseDetail({ expenses, isLoading }) {
  const params = useParams();

  const expense = expenses.find((expense) => expense.id === Number(params.id));

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (!expense) {     
    return <p>Expense not found</p>;
  }

  return (
    <div>
      <h3>Title: {expense.title}</h3>
      <p>Amount: ${expense.amount}</p>
      <p>Category: {expense.category}</p>
      <p>Date: {expense.date}</p>
      <Link to="/">Back to all expenses</Link>
    </div>
  );
}

export default ExpenseDetail;