const ExpenseItems = ({item,onDelete}) => {
  return (
    <div>
      <div className="expense-items">
          <span>{item.title}</span>
          <span>₹{item.amount}</span>
          <button onClick={() =>onDelete(item.id)}>❌</button>
        </div> 
    </div>
  )
}

export default ExpenseItems