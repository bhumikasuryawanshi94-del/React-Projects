import React from 'react'

function UserDetails({user, onClose}) {

    if (!user) return null
    
    return (
    <div className="bg-white p-6 rounded-lg shadow-lg mt-5">

        <h2 className="text-2xl font-bold mb-3">
                User Details
        </h2>

        <p><strong>Name:</strong> {user.name}</p>

        <p><strong>Username:</strong> {user.username}</p>

        <p><strong>Email:</strong> {user.email}</p>

        <p><strong>Phone:</strong> {user.phone}</p>

        <p><strong>Website:</strong> {user.website}</p>

        <p><strong>City:</strong> {user.address.city}</p>

        <p><strong>Company:</strong> {user.company.name}</p>
      
        <button
            onClick={onClose}
            className="bg-red-500 text-white px-4 py-2 rounded mt-4"
            >Close
        </button>

    </div>
  )
}

export default UserDetails
