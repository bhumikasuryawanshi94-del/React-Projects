
import { useState } from 'react'

function StudentForm() {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [mobile, setMobile] = useState("")
  const [course, setCourse] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e) => {
  e.preventDefault()

  if (!name || !email || !mobile || !course) {
    setError("Please fill all the fields")
    return
  }

  setError("")
  alert("Registration Successful!")
}


  return (
    <div className="container">
      <h1>Student Registration Form</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}

    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <h3>Your Name: {name}</h3>
      
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />
        <h3>Your Email: {email}</h3>

        <input
        type="tel"
        placeholder="Enter mobile number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        />
        <h3>Your Mobile: {mobile}</h3>

        <select
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        >
        <option value="">Select Course</option>
        <option value="BCA">BCA</option>
        <option value="BBA">BBA</option>
        <option value="B.Tech">B.Tech</option>
        <option value="MCA">MCA</option>
        </select>

        <h3>Selected Course: {course}</h3>

        <button type="submit">Register</button>         

    </form>

        
    </div>
  )
}

export default StudentForm


