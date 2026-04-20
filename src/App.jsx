import { useState,useEffect } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import "./App.css"

const App = () => {
  const [expense,setExpense] = useState(() => {
    const saveData = localStorage.getItem("Expenses");
    return saveData  ? JSON.parse(saveData) : [];
  });

  const expeseAdd = (exp) => {
    setExpense((prev)=>[...prev,exp]);
    console.log("Add",exp);
  }

  useEffect(() => {
    localStorage.setItem("Expenses", JSON.stringify(expense))
  },[expense])

  const expeseDelete = (id) => {
    setExpense((prev) => prev.filter((item) => item.id !== id))
  }
    const totalMoney = expense.reduce((sum , item) => sum + item.amount,0)
  return (
    <>
        <div className="container">
          <h2>💸 BudgetBuddy</h2>
          <ExpenseForm onAddExpense={expeseAdd}/>
          <h3 className="total">Total Money = ₹{totalMoney.toFixed(2)}</h3>
          <ExpenseList expenses={expense} onDelete={expeseDelete}/>
        </div>
    </>
  )
}

export default App