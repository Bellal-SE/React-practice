import { useState } from 'react'
import './App.css'

function App() {
  let [counter,setCounter] = useState(0)
  
  const incVal = () => {
    if(counter >= 20) return;
    counter += 1;
    setCounter(counter)
  }

  const decVal = () => {
    if(counter <= 0) return;
    counter -= 1;
    setCounter(counter)
  }
  return (
    <>
     <p>counter = {counter}</p>
     <button onClick={incVal}>increase {counter}</button>
     <button onClick={decVal}>decrease {counter}</button>
    </>
  )
}

export default App
