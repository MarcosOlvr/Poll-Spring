import { useState } from 'react'
import Header from './pages/header/Header'
import { Route, Routes } from 'react-router-dom'
import Signup from './pages/auth/signup/Signup'
import Login from './pages/auth/login/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Routes>
        <Route path='/register' element={<Signup />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </>
  )
}

export default App
