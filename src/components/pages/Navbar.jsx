import React from 'react'
import '../../css/Navbar.css'
import { Link } from "react-router-dom";


export default function Navbar() {
  return (
<nav className='navbar'>
 <div className="navbar-brand">
  <Link to='/'>Movies App</Link>
 </div>
<div className="navbar-link">
 <Link to='/' className='nav-link'>Home</Link>
        <Link to='/favourites' className='nav-link'>Favourites</Link>
 </div>


</nav>

  )
}
