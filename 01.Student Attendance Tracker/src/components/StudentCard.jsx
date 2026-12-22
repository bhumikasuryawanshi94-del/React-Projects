
function StudentCard({ student , updateAttendance }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md flex justify-between items-center">

      <div>
        <h2 className="text-lg font-semibold">
          {student.name}
        </h2>

        <p className="text-gray-600">
          Status: {student.status}
        </p>
      </div>

      <div className="flex gap-2">
        <button onClick={() => updateAttendance(student.id, "Present")}
        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300 cursor-pointer">
          Present
        </button>

        <button onClick={() => updateAttendance(student.id, "Absent")}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300">
          Absent
        </button>
      </div>

    </div>
  );
}

export default StudentCard;
