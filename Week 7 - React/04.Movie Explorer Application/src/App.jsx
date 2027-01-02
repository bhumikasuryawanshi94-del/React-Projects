import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Movies from './pages/Movies'
import About from './pages/About'
import MovieDetails from './pages/MovieDetails'

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <main className="min-h-screen bg-gray-100">
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/movies" element={<Movies />} />

          <Route path="/about" element={<About />} />

          <Route path="/movie/:id" element={<MovieDetails />} />

        </Routes>
      </main>

      <Footer />

    </BrowserRouter>
  )
}

export default App