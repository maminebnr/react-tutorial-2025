import { useState } from 'react'
import './App.css'

function App() {
  const [num1, setNum1] = useState("")
  const [num2, setNum2] = useState("");
  const [sum, setSum] = useState(0);

  const handleSum=()=>{
   
    const n1=parseFloat(num1);
    const n2=parseFloat(num2);
     if(isNaN(n1) || isNaN(n2)){
      alert("num1 and num2 must be number ")
    }else{
      setSum(n1+n2)
    }

  }

  return (
    <>
      
      <h1>sum two numbers  </h1>
      enter x:<input type="number" placeholder='enter the number one' value={num1} onChange={(e)=> {setNum1(e.target.value)}} />
      enter x :<input type="number" placeholder='enter the second one' value={num2} onChange={(e)=> {setNum2(e.target.value)}} />

      <div className="card">
        <button onClick={handleSum}>
          sim is {sum}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
