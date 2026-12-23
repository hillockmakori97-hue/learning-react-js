import { useState } from "react"
import Navbar from "./components/Navbar" 

function App(){
   
  const [count,setCount] = useState(0)
  const [name,setName] = useState('')

  function increaseCount(){
     setCount(count + 1)
  }

  function changeName(){
      setName("Jack")
  }

   return (
        <div>
            <Navbar/> 



        </div>
   )
}

export default App