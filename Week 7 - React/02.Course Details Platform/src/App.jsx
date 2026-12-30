import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import CourseDetails from './pages/CourseDetails'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course/:id" element={<CourseDetails />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App