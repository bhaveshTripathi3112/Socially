import { useContext, useState } from 'react'



import './App.css'
import Login from './pages/Login/Login'
import Signup from './pages/Signup/Signup'
import {BrowserRouter, createBrowserRouter ,createRoutesFromElements,Navigate,Route,RouterProvider} from "react-router-dom"

import Home from './pages/Home/Home.jsx'
import Layout from './Layout.jsx'
import Profile from './pages/Profile/Profile.jsx'
import { AuthContext } from './contexts/authContext.jsx'


function App() {
  const {currentUser} = useContext(AuthContext)
  
  const ProtectedRoute=({children})=>{
    if(!currentUser){
      return <Navigate to="/login" />
    }
    return children
  }
  const router = createBrowserRouter(
  createRoutesFromElements(
    <>
    <Route path="/" element={
      <ProtectedRoute>
        <Layout/>
      </ProtectedRoute>
      } 
    >
      <Route path="/" element={<Home/>} />
      <Route path="/profile/:id" element={<Profile />} />
      
    </Route>
    <Route path ='/login' element={<Login/>} /> 
    <Route path ='/signup' element={<Signup/> } /> 
    </>
  )
)

  return (
    
    <div>
    <RouterProvider router={router} />
    </div>
    
  )
}

export default App
