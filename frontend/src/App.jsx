import { useState } from 'react'
import './App.css'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import Tickets from './pages/Tickets'
import {Routes,Route} from 'react-router-dom'


function App() {


  return (
    <>

    <Routes>
      <Route path = "/login" element = { <Login/> } />
      <Route path = "/register" element = {<Register/>} />
      <Route path = "/tickets" element = { <Tickets/> } />
      <Route path = "/dashboard" element = { <Dashboard/> } />
    </Routes>
      
    </>
  )
}

export default App
