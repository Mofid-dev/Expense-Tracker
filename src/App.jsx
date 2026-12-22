import { useState } from "react"


function App() {

  const [ transactions, setTransactions ] = useState([
    {
      id: 1,
      type: "income",
      amount: 500,
      description: "Salary",
      date: "12-Sep-2026"
    },
    {
      id: 2,
      type: "expense",
      amount: 50,
      description: "GYM",
      date: "14-Sep-2026"
    },
    {
      id: 3,
      type: "expense",
      amount: 100,
      description: "Univesitye",
      date: "15-Sep-2026"
    },{
      id: 4,
      type: "income",
      amount: 100,
      description: "Guno",
      date: "17-Sep-2026"
    },
    {
      id: 6,
      type: "expense",
      amount: 170,
      description: "Shopping",
      date: "19-Sep-2026"
    },
  ])

  const [ incomeAmount, setIncomeAmount ] = useState("")
  const [ incomeDescription, setIncomeDescription ] = useState("")

  const [ expenseAmount, setExpenseAmount ] = useState("")
  const [ expenseDescription, setExpenseDescription ] = useState("")

  // console.log(Date.now())

  const totalIncome = transactions 
    .filter(transaction => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0)

  const totalExpense = transactions
    .filter(transaction => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0)

  const balace = totalIncome - totalExpense


  const addIncome = () => {
    const newTransaction = {
      id: Date.now(),
      type: "income",
      amount: Number(incomeAmount),
      description: incomeDescription,
      date: "20-11-2026"
    }

    setTransactions([...transactions, newTransaction])

    setIncomeAmount("")
    setIncomeDescription("")
  }

  const date  = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  })

  // console.log(date)

  const addExpense = () => {
    const newTransaction = {
      id: Date.now(),
      type: "expense",
      amount: Number(expenseAmount),
      description: expenseDescription,
      date: date
    }

    setTransactions([...transactions, newTransaction])

    setExpenseAmount("")
    setExpenseDescription("")
  }

  const deleteTransaction = (id) => {
    const updatedTransaction = transactions.filter(function(transaction) {
      return transaction.id !== id
    }) 

    setTransactions(updatedTransaction)
  }

  return (  
    <div className="container">
      {/* HEADER SECTION */}
      <div className="header">
        <div className="brand">
          <img className="logo" src="https://cdn-icons-png.flaticon.com/512/10149/10149443.png" alt="" />
          <div className="brand-info">
            <h1>My Budget</h1>
            <p>Track your Money. Build better habits</p>
          </div>
        </div>
        <div className="date">
          <i className="fa-solid fa-calendar-days"></i>
          <p>{date}</p>
        </div>
      </div>


      {/* TRACKER SECTION */}

      <div className="tracker-section">

        <div className="tracker income">
          <div className="icon">
            <i className="fa-solid fa-arrow-down"></i>
          </div>
          <div className="tracker-info income-info">
            <span>Total Income</span>
            <h1>${totalIncome.toFixed(2)}</h1>
          </div>
        </div>

        <div className="tracker expense">
          <div className="icon">
            <i className="fa-solid fa-arrow-up"></i>
          </div>
          <div className="tracker-info expense-info">
            <span>Total expense</span>
            <h1>${totalExpense.toFixed(2)}</h1>
          </div>
        </div>

        <div className="tracker balance">
          <div className="icon">
            <i className="fa-solid fa-wallet"></i>
          </div>
          <div className="tracker-info balance-info">
            <span>balance</span>
            <h1>${balace.toFixed(2)}</h1>
          </div>
        </div>
        
      </div>

      <div className="main-section">

        <div className="input-section">

          
          <div className="income-input-section">
            <h3 className="input-header">Add income</h3>
            <div className="income-input-header">
              <div className="income-icon">
                <i className="fa-solid fa-arrow-up"></i>
              </div>
              <span>Income</span>
            </div>
            <div className="income-input-part">
              <div className="the-input">
                <label htmlFor=""><i className="fa-solid fa-dollar-sign"></i></label>
                <input 
                  type="text" 
                  placeholder="Enter amount (e.g. 500)"
                  value={incomeAmount}
                  onChange={(event) => setIncomeAmount(event.target.value)}
                />
              </div>
              <div className="the-input">
                <label htmlFor=""><i className="fa-regular fa-file-lines"></i></label>
                <input 
                  type="text" 
                  placeholder="Description" 
                  value={incomeDescription}
                  onChange={(event) => setIncomeDescription(event.target.value)}
                />
              </div>
              <button 
                className="add-btn add-income-btn"
                onClick={addIncome}
              >Add Income</button>
            </div>
          </div>


          <div className="expense-input-section">
            <h3 className="input-header">Add Expense</h3>
            <div className="expense-input-header">
              <div className="expense-icon">
                <i className="fa-solid fa-arrow-down"></i>
              </div>
              <span>Expense</span>
            </div>
            <div className="income-input-part">
              <div className="the-input">
                <label htmlFor=""><i className="fa-solid fa-dollar-sign"></i></label>
                <input 
                  type="text" 
                  placeholder="Enter amount (e.g. 50)" 
                  value={expenseAmount}
                  onChange={(event) => setExpenseAmount(event.target.value)}
                />
              </div>
              <div className="the-input">
                <label htmlFor=""><i className="fa-regular fa-file-lines"></i></label>
                <input 
                  type="text" 
                  placeholder="Description (e.g. food, Transport)"
                  value={expenseDescription}
                  onChange={(event) => setExpenseDescription(event.target.value)} 
                />
              </div>
              <button 
                className="add-btn add-expense-btn"
                onClick={addExpense}
              >Add Expense</button>
            </div>
          </div>


        </div>

        <div className="transactions-section">
          <h3 className="transaction-header">Recent Transactions</h3>

          {transactions.map((transaction, index) => {
            return (
              <div className="transaction" key={index}>
                <div className="left">
                  <div className={transaction.type === "income" ? "income-icon" : "expense-icon"}>
                    <i className={transaction.type === "income" ? "fa-solid fa-arrow-down" : "fa-solid fa-arrow-down"}></i>
                  </div>
                  <div className="trans-info">
                    <h4>{transaction.description}</h4>
                    <span>{transaction.date}</span>
                  </div>
                </div>
                <div className="right">
                  <div className="trans-amount">
                    <h3 className={transaction.type === "income" ? "amount income-amount" : "amount expense-amount"}>{transaction.type === "income" ? "+" : "-"} ${transaction.amount.toFixed(2)}</h3>
                  </div>
                  <button 
                    className="delete-btn"
                    onClick={() => deleteTransaction(transaction.id)}
                  >
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              </div>
            )
          })}

        </div>
      </div>

    </div>
  )
}

export default App
