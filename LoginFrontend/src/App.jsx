import './App.css'
import Signup from "./components/Signup.jsx"
import Login from "./components/Login.jsx"
import Welcome from "./components/Welcome.jsx"
import { Routes, Route } from 'react-router-dom'

function App() {

  return ( 
    <Routes>
      <Route path='/' element={ <Signup /> }/>
      <Route path='/login' element={ <Login /> }/>
      <Route path='/welcome' element={ <Welcome /> }/>
    </Routes>
  )
}

export default App
