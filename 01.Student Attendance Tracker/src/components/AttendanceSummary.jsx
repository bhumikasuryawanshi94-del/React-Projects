
function AttendanceSummary({ students }) {

    const totalStudents = students.length;

    const presentCount = students.filter(
        (student) => student.status === "Present"
        ).length;

    const absentCount = students.filter(
        (student) => student.status === "Absent"
        ).length;

    const markedStudents = presentCount + absentCount;

    const percentage = markedStudents === 0 ? 0 : (presentCount / markedStudents) * 100;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">

      <div className="bg-blue-100 p-5 rounded-xl text-center">
        <h2 className="text-lg font-semibold">Total Students</h2>
        <p className="text-2xl font-bold">{totalStudents}</p>
      </div>

      <div className="bg-green-100 p-5 rounded-xl text-center">
        <h2 className="text-lg font-semibold">Present</h2>
        <p className="text-2xl font-bold">{presentCount}</p>
      </div>

      <div className="bg-red-100 p-5 rounded-xl text-center">
        <h2 className="text-lg font-semibold">Absent</h2>
        <p className="text-2xl font-bold">{absentCount}</p>
      </div>

      <div className="bg-yellow-100 p-5 rounded-xl text-center">
        <h2 className="text-lg font-semibold">Attendance</h2>
        <p className="text-2xl font-bold">
          {percentage.toFixed(2)}%
        </p>
      </div>

    </div>
  );
}

export default AttendanceSummary;
