
import { useState } from 'react'
import './App.css'
import Navbar from './Component/Navbar'
import NewsBord from './Component/NewsBord'

function App() {
 let [category,setCategory]=useState("general")

  return (
    <>
      <div>
        <Navbar setCategory={setCategory}/>
        <NewsBord category={category}/>
      </div>
        
    </>
  )
}

export default App
