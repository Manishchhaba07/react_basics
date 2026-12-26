import { useState } from 'react'
import './App.css'

function App() {
  const [counter, setCounter] = useState(15)
  
  // let counter = 5;
  
  const addValue = ()=>{
    // console.log("Value Added", Math.random());
    // console.log("Clicked", counter)
    // counter = counter + 1 
    // setCounter(counter + 1) 

    if(counter < 20){
      setCounter(counter + 1)
    }
  }

  const removeValue = ()=>{
    // console.log("Value Added", Math.random());
    // setCounter(counter - 1)

    if(counter > 0){
      setCounter(counter - 1)
    }

  }

  return (
    <div id="center">
      <h1>Chai aur React</h1>
      <h2>Counter value: {counter}</h2>
      <button onClick={addValue} >Add Value</button>
      <button onClick={removeValue}>Remove Value</button>
    </div>  
  )
}

export default App
