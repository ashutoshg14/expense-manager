import  { useState,useEffect,useRef } from 'react'

const ExpenseForm = ({onAddExpense}) => {

  const [title,setTitle] = useState()
  const [amount,setAmount] = useState()
  const titleRef = useRef()

  const handleSubmit = (e) => {
    e.preventDefault();

    if(!title || !amount) return alert("Please All Fields");

    const newExp = {
      id:Date.now(),
      title,
      amount:parseFloat(amount)
    }
      onAddExpense(newExp)
      setAmount("");
      setTitle("")
      titleRef.current.focus()
  }
  
  return (
    <div>
      <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Products-Name" value={title} onChange={(e) => setTitle(e.target.value)} ref={titleRef} />
          <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)}/>
          <button type="submit">Add Items</button>
        </form>
    </div>
  )
}

export default ExpenseForm