import React from 'react'
import StudentCard from './studentCard';

function StudentList({ students , updateAttendance }) {
  return (
    <div className="max-w-3xl mx-auto space-y-4 px-4">
      
      {students.map((student) => (
        <StudentCard
            key={student.id}
            student={student}
            updateAttendance={updateAttendance}
        />
      ))}
    </div>
  )
}

export default StudentList;

