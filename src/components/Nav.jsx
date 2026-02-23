import React from 'react'
import './Nav.css'
import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <nav>
      <NavLink to="/"> <h1>Home</h1></NavLink>
      <NavLink to="/products"><h1>Products</h1></NavLink>
      <NavLink to="/about"><h1>About</h1></NavLink>
      <NavLink to="/contact"><h1>Contacts</h1></NavLink>
    </nav>
  )
}


export default Nav