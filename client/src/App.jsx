import { useState } from 'react'
import Home from './pages/home/Home'
import { Routes, Route } from 'react-router-dom';
import Menu from './pages/menu/Menu';
import ScrollToTop from './components/scrollToTop/ScrollToTop';
import Contact from './pages/contact/Contact';
import About from './pages/about/About';

function App() {

  return (
  <>
<ScrollToTop />

  <Routes>
    <Route index element={<Home />} />
    <Route path='/menu' element={<Menu />} />
    <Route path='/contact' element={<Contact />} />
    <Route path='/about' element={<About />} />
  </Routes>
  </>
  )
}

export default App
