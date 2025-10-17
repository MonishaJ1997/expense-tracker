import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const ExpenseItem = ({ expense }) => {
  const { deleteExpense } = useContext(ExpenseContext);
  return (
    <li className="flex justify-between items-center bg-gray-100 p-2 rounded">
      <span>{expense.title}</span>
      <div className="flex items-center gap-4">
        <span>₹{expense.amount}</span>
        <button
          onClick={() => deleteExpense(expense.id)}
          className="text-red-500 font-bold"
        >
          ✕
        </button>
      </div>
    </li>
  );
};

export default ExpenseItem;
