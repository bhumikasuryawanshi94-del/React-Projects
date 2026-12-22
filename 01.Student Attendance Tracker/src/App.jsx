import { useState } from 'react'
import StudentList from './components/studentList'
import AttendanceSummary from './components/AttendanceSummary';

import './App.css'

function App() {
  

 const studentData = [
    {
      id: 1,
      name: "Priya Patil",
      status: "Not Marked"
    },
    {
      id: 2,
      name: "Rahul Sharma",
      status: "Not Marked"
    },
    {
      id: 3,
      name: "Amit Kumar",
      status: "Not Marked"
    },
    {
      id: 4,
      name: "Sneha Joshi",
      status: "Not Marked"
    },
    {
      id: 5,
      name: "Rohan Shah",
      status: "Not Marked"
    },
    {
      id: 6,
      name: "Neha Deshmukh",
      status: "Not Marked"
    },
    {
      id: 7,
      name: "Karan Mehta",
      status: "Not Marked"
    },
    {
      id: 8,
      name: "Pooja Kulkarni",
      status: "Not Marked"
    },
    {
      id: 9,
      name: "Akash More",
      status: "Not Marked"
    },
    {
      id: 10,
      name: "Anjali Pawar", 
      status: "Not Marked"
    },
  ]

 const [students, setStudents] = useState(studentData);

  const updateAttendance = (id, newStatus) => {
    setStudents(
      students.map((student) =>
        student.id === id ? { ...student, status: newStatus } : student
      )
    );
  };


  return (
    <>
      <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-8 mt-6 tracking-wide">
      Student Attendance Tracker
      </h1>

      <AttendanceSummary students={students} />
      
      <StudentList
      students={students}
      updateAttendance={updateAttendance}
      />

    </>
  )
}

export default App
