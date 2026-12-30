import React from 'react'
import './App.css'
import {Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProductList from './pages/ProductList'
import ProductDetails from './pages/ProductDetails'

function App() {
  return (
    <div>
      <Navbar />

    <Routes>
      <Route path="/" element={<ProductList />} />

      <Route path="/products/:id" element={<ProductDetails />} />
    </Routes>

      <Footer />
    </div>
  )
}

export default App