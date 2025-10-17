import React from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import { ExpenseProvider } from "./context/ExpenseContext";
import ErrorBoundary from "./components/ErrorBoundary";

const App = () => {
  return (
    <ErrorBoundary>
      <ExpenseProvider>
        <div className="max-w-lg mx-auto p-6 mt-10 bg-white shadow-md rounded">
          <h1 className="text-2xl font-bold text-center mb-4">
            💸 Expense Tracker
          </h1>
          <ExpenseForm />
          <ExpenseList />
        </div>
      </ExpenseProvider>
    </ErrorBoundary>
  );
};

export default App;
