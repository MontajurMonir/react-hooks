
import { useState } from 'react';
import './App.css'

function App() {

const [count, setCount] = useState(5)
console.log(count);

const addValue =()=>{
  if (count < 10 && count >= 0) {
    setCount(count + 1)
    
    
  }
}
const removeValue =()=>{
  if (count <= 10 && count > 0) {
    setCount(count - 1)
    
    
  }
  
}





  return (
<>
<h1>{count}</h1>
<button onClick={addValue}>AddValue</button>
<button onClick={removeValue}>RemoveValue</button>
</>
  )
}

export default App


