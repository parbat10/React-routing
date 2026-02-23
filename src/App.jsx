import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './components/Home'
import About from './components/About'
import Products from './components/Products'
import Contact from './components/Contact'
import EachProduct from './components/EachProduct'

const App = () => {
  return (
    <>
    <Nav />
    <Routes>
      <Route path='/' element={<Home />} /> 
      <Route path='/products' element={<Products/>}/>
      <Route path='/about' element={<About />}/>
      <Route path='/contact' element={<Contact />}/>
      <Route path='/products/:id' element={<EachProduct />}/>
    </Routes>
    </>
  )
}

export default App