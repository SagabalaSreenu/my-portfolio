import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../logo.png'
import './Navbar.css'

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className='Navbar'>

      {/* Logo */}
      <Link to="/">
        <img src={logo} alt="Logo" className='logo' />
      </Link>

      {/* Desktop Menu */}
      <ul className='desktopMenu'>
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/aboutme'>AboutMe</Link></li>
        <li><Link to='/projects'>Projects</Link></li>
        <li><Link to='/contactus'>ContactUs</Link></li>
      </ul>

      {/* Button */}
      <Link to="/contactus">
        <button className='btn'>LET'S TALK</button>
      </Link>

      {/* Hamburger */}
      <div className='hamburger' onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* Mobile Menu */}
      <div className={`mobileMenu ${menuOpen ? 'active' : ''}`}>
        <li onClick={() => setMenuOpen(false)}><Link to='/'>Home</Link></li>
        <li onClick={() => setMenuOpen(false)}><Link to='/aboutme'>AboutMe</Link></li>
        <li onClick={() => setMenuOpen(false)}><Link to='/projects'>Projects</Link></li>
        <li onClick={() => setMenuOpen(false)}><Link to='/contactus'>ContactUs</Link></li>
      </div>

    </div>
  )
}