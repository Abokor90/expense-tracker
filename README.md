# Expense Tracker

A full-stack expense tracking application, built step by step as a learning project. Users will be able to record, categorize, search, and summarize their expenses.

> **Status:** frontend in progress (React, using mock data). Backend and database come next.

## Features

**Implemented**

- [x] Display a list of expenses (title, amount, category, date)
- [x] Mark an expense as paid or unpaid
- [x] Highlight an expense when hovering over it
- [x] "Add expense" form (title, amount, category, date); not saved to the list yet
- [x] Expenses are rendered from a list of data
- [x] Empty state message when there are no expenses
- [x] Add new expenses with a form (title, amount, category, date)
- [x] Browser tab title shows the number of expenses
- [x] Expenses are loaded from a data file, with loading and error messages
- [x] A separate page for each expense (/expenses/:id), with a link back
- [x] "Page not found" message for unknown addresses
- [x] Total of all expenses, updated automatically


**Planned**

- [ ] Add, edit, and delete expenses
- [ ] Categories
- [ ] Search and filtering
- [ ] Expense summaries
- [ ] User accounts and authentication
- [ ] Persistent storage with PostgreSQL
- [ ] Deployment

## Tech Stack

**Current**

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- ESLint

**Planned**

- Node.js + Express (REST API)
- PostgreSQL
- JWT or session-based authentication

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open the local address printed in the terminal (usually `http://localhost:5173/`).

## Project Structure

```
expense-tracker/
├── public/
├── src/
│   ├── components/
│   │   └── ExpenseItem.jsx   # Displays one expense
│   ├── App.jsx               # Root component
│   ├── main.jsx              # Entry point
│   └── index.css
├── index.html
└── package.json
```

## Learning Notes

The notes and exercises behind this project live in my [React course repo](#). Replace `#` with the link to your course repo on GitHub.


## Practice: building features on my own (Expense Tracker)

I planned each feature first (who owns the state, what travels down, what travels up), then wrote the code. These are the ideas I used.


### Delete an expense

- The list lives in App, so the function that changes it lives in App. The button lives in ExpenseItem.
- The function goes down as a prop (onDelete={handleDeleteExpense}). The child calls it and sends the id up (onClick={() => onDelete(id)}).
- .filter() makes a new list without the deleted item: expenses.filter((expense) => expense.id !== id).
- key is only for React. The child cannot read it, so the id is also sent as a normal prop.
- Deleting only changes the copy in state. After a reload the item comes back, because the real data is still in the file. Saving changes for real needs a backend.


### A total that updates itself

- The total is not state. It can always be worked out from the list, so it is calculated above the return with .reduce().
- When state changes, the component runs again from the top, and the calculation runs again with the new list. It can never be out of date.
- Amounts must be numbers. A string would be joined as text (0 + "10" gives "010").


### Search and filter

- The search text and the selected category are state (starting as ""). The smaller list is calculated, not state.
- .includes("") is true for every text, so an empty search box shows everything.
- Use .toLowerCase() on both sides so the search ignores capital letters.
- Two conditions at once: keep an item only when both are true.

```javascript
const filteredExpenses = expenses.filter((expense) => {
  const matchesSearch = expense.title.toLowerCase().includes(searchText.toLowerCase());
  // "" means "all categories", so everything passes when nothing is picked
  const matchesCategory = selectedCategory === "" || expense.category === selectedCategory;
  return matchesSearch && matchesCategory;
});

// A variable must be created BEFORE it is used
const total = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
```

- => ( ... ) returns the result. => { ... } needs the word return. Forgetting it makes .map() show nothing and .filter() remove everything.
- The "empty" message should look at the filtered list, so a search with no result is not a blank space.


#### Habits

- Plan first: who owns the state? what goes down? what goes up?
- If a change does not appear, save the file and refresh the page (Ctrl + Shift + R) before looking for a bug.
- A dropdown can only filter by categories it contains, so the data and the dropdown must use the same names.