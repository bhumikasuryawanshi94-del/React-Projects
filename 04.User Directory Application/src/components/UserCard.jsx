import React from 'react'

function UserCard({user, onClick}) {

    
  return (
     <div className="bg-white p-5 rounded-lg shadow-md">

        <h2 className="text-xl font-bold">
                {user.name}
        </h2>

        <p className="text-gray-600">
                {user.email}
        </p>

        <button
            onClick={onClick}
            className="bg-blue-500 text-white px-4 py-2 rounded mt-3"
        >View Details
        </button>

    </div>
  )
}

export default UserCard
