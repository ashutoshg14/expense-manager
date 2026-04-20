import { useState,useEffect } from "react"
import ExpenseItems from "./ExpenseItems"

const ExpenseList = ({expenses,onDelete}) => {

  if(expenses.length === 0) {
    return <p className="no-expes">No Products Yet</p>
  }
  return (
    <div>
        <div className="expense-list">
          {
            expenses.map((items) =>(
              <ExpenseItems key={items.id} item={items} onDelete={onDelete}/>
            ))
          }
              
        </div>
    </div>
  )
}

export default ExpenseList