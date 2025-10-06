import React from 'react'
import Navbar from '../components/Navbar'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Homepage from './Homepage';
import Profilepage from './Profilepage';
import UserCard from '../components/UserCard';
import Formpage from './Formpage';
import DashBoard from './nav/DashBoard';
import Settings from './nav/Settings';
import Lists from './nav/Lists';
const App = () => {
  return (
    <div className='app-container'>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Homepage />}>
            <Route index element={<DashBoard />} />
            <Route path='settings' element={<Settings />} />
            <Route path='lists' element={<Lists />} />
            <Route path='/user/:id' element={<UserCard />} />
          </Route>
          <Route path="/profile" element={<Profilepage />} />
          <Route path="/form" element={<Formpage />} />
          <Route path='/old-profile' element={<Navigate to='/profile' />} />
          <Route path="*" element={<h2>404 page not found</h2>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App