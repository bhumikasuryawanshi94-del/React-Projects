import { useState } from 'react'
import './App.css'
import JobPreview from './components/JobPreview'



function App() {

  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  position: "",
  experience: "",
  skills: [],
  })

  const [errors, setErrors] = useState({})

  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData, 
      [e.target.name]: e.target.value,
    })
  }


  const handleBlur = (e) => {
  const { name, value } = e.target

  let message = ""

  if (!value.trim()) {
    message = `${name} is required`
  }
  else if (name === "email" && !/\S+@\S+\.\S+/.test(value)) {
    message = "Please enter a valid email"
  }
  else if (name === "phone" && !/^\d{10}$/.test(value)) {
    message = "Please enter a valid 10-digit phone number"
  }

  setErrors({
    ...errors,
    [name]: message
  })
}


  const handleSkillChange = (e) => {
  const { value, checked } = e.target

  if (checked) {
    setFormData({
      ...formData,
      skills: [...formData.skills, value]
    })
  } else {
    setFormData({
      ...formData,
      skills: formData.skills.filter((skill) => skill !== value)
    })
  }
}


const validateForm = () => {
  const newErrors = {}

  if (!formData.name.trim()) {
    newErrors.name = "Name is required"
  }

  if (!formData.email.trim()) {
    newErrors.email = "Email is required"
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = "Enter a valid email"
  }

  if (!/^\d{10}$/.test(formData.phone)) {
    newErrors.phone = "Enter a valid 10-digit phone number"
  }

  if (!formData.position) {
    newErrors.position = "Please select a job position"
  }

  if (!formData.experience) {
    newErrors.experience = "Please select experience"
  }

  if (formData.skills.length === 0) {
    newErrors.skills = "Please select at least one skill"
  }

  setErrors(newErrors)
  
  return Object.keys(newErrors).length === 0
  }
  
  
  const handleSubmit = () => {
  const isValid = validateForm()

  if (isValid) {
    setSuccess(true)
  } else {
    setSuccess(false)
  }
}

  
  return (
    
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Job Application Portal
      </h1>

     <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

      <div className="bg-white p-6 rounded-xl shadow-md">

        <h2 className="text-xl font-semibold mb-5">
          Apply for a Job
        </h2>

        {/* Name */}
        <label className="block mb-2 font-medium">
          Full Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your name"
          className="w-full border p-2 rounded-lg mb-4"
        />

        {errors.name && (
        <p className="text-red-500 text-sm mb-3">
        {errors.name}
        </p>
        )}

        {/* Email */}
        <label className="block mb-2 font-medium">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your email"
          className="w-full border p-2 rounded-lg mb-4"
        />

        {errors.email && (
        <p className="text-red-500 text-sm mb-3">
        {errors.email}
        </p>
        )}

        {/* Phone */}
        <label className="block mb-2 font-medium">
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your phone number"
          className="w-full border p-2 rounded-lg mb-4"
        />

        {errors.phone && (
        <p className="text-red-500 text-sm mb-3">
        {errors.phone}
        </p>
        )}

        <label className="block mb-2 font-medium">
          Job Position
        </label>

        <select
          name="position"
          value={formData.position}
          onChange={handleChange}
          onBlur={handleBlur}
          className="w-full border p-2 rounded-lg mb-4"
        >
          <option value="">Select Position</option>
          <option value="Frontend Developer">Frontend Developer</option>
          <option value="Backend Developer">Backend Developer</option>
          <option value="Full Stack Developer">Full Stack Developer</option>
          <option value="UI/UX Designer">UI/UX Designer</option>
        </select>

        {errors.position && (
        <p className="text-red-500 text-sm mb-3">
        {errors.position}
        </p>
        )}


        <label className="block mb-2 font-medium">
          Experience
        </label>

        <select
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          onBlur={handleBlur}
          className="w-full border p-2 rounded-lg mb-4"
        >
          <option value="">Select Experience</option>
          <option value="Fresher">Fresher</option>
          <option value="1-2 Years">1-2 Years</option>
          <option value="3-5 Years">3-5 Years</option>
          <option value="5+ Years">5+ Years</option>
        </select>

        {errors.experience && (
        <p className="text-red-500 text-sm mb-3">
        {errors.experience}
        </p>
        )}


        <label className="block mb-3 font-medium">
          Select Your Skills
        </label>

      <div className="flex flex-wrap gap-4 mb-5">

        {["HTML", "CSS", "JavaScript", "React", "Node.js"].map((skill) => (
          <label key={skill} className="flex items-center gap-2">
            <input
              type="checkbox"
              value={skill}
              checked={formData.skills.includes(skill)}
              onChange={handleSkillChange}
            />
            {skill}
          </label>
        ))}

      </div>

      {errors.skills && (
      <p className="text-red-500 text-sm mb-3">
      {errors.skills}
      </p>
      )}

    <button
    type="button"
    onClick={handleSubmit}
    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
    >
    Submit Application
    </button>

    {success && (
      <p className="text-green-600 text-center mt-4">
        Application submitted successfully!
      </p>
    )}

    </div>

    {/* Live Preview */}
<JobPreview formData={formData} />

</div>
</div>

    
  )
}



export default App
