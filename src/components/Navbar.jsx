import React from 'react'
import { Link } from 'react-router-dom';
import './Navbar.css'
const Navbar = () => {
  return (
      <div  className='navbar'>
        <nav>
            <ul style={{ display: 'flex', listStyle: 'none', gap: '1rem', padding: 0 }}>
                <li>
                    <Link to="/">Homepage</Link>
                  </li>
                  <li>
                      <Link to="/old-profile">Old Profile</Link>
                  </li>
                <li>
                    <Link to="/profile">Profilepage</Link>
                </li>
                <li>
                    <Link to="/form">Formpage</Link>
                  </li>
                  
                <li>
                    <Link to="/not-found">Not Found</Link>
                </li>
            </ul>
        </nav>
    </div>
  )
}

export default Navbar