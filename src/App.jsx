import { useState } from 'react'
 
import './App.css'
import { Route, Routes } from 'react-router-dom'
import PageB from './pages/myriam/PageB'


function App() {
   

  return (
    <>
       <Routes>
        <Route path='/' element={<h1>Home Page</h1>}/>
        <Route path='/myriam' element={<PageB/>}/>
       </Routes>
    </>
  )
}

export default App
