import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import Nav from './Components/Nav'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Nav />
        {/* <Routes>

        </Routes> */}
      </Router>
    </>
  )
}

export default App
