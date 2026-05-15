import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/react.svg'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Add from './components/Add'
import { Route, Routes } from 'react-router-dom'



function App() {
  const [count, setCount] = useState(0)

  return (
    <> 
   <Navbar/>
   <Routes>
  <Route path="/"element={<Add/>}></Route>
  <Route path="/Add"element={<Home/>}></Route>
  </Routes>
  </>
  )
}

export default App