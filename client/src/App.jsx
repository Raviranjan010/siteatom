import React from 'react'
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Home from './pages/Home.jsx'
import useGetCurrentUser from './hooks/useGetCurrentUser.jsx';
export const serverUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:8000'
import { useSelector } from 'react-redux';
import Dashboard from './pages/Dashboard.jsx';
import Generate from './pages/Generate.jsx';
import Editor from './pages/Editor.jsx';




const App = () => {
  useGetCurrentUser()
  const {userData}=useSelector(state=>state.user)
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/dashboard' element={userData?<Dashboard/>:<Home/>}/>

        {/* Generate Page verification */}
        <Route path='/generate' element={userData?<Generate/>:<Home/>}/>
        {/* /editor without id should not exist; redirect */}
        <Route path='/editor' element={<Navigate to='/dashboard' replace />} />
        <Route path='/editor/:id' element={userData?<Editor/>:<Home/>}/>

      </Routes>
    </BrowserRouter>
    
  )
}

export default App
