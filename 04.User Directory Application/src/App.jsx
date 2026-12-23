import { useState, useEffect } from 'react'
import UserCard from './components/UserCard'
import UserDetails from './components/UserDetails'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState(null)

  useEffect(() => {

    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
      .catch((error) => {
        console.log(error)
        setLoading(false)
      })
  }, [])

 return (
    
  <div className="min-h-screen bg-gray-100 p-8">

    <h1 className="text-3xl font-bold text-center mb-8">
      User Directory
    </h1>

    {loading ? (
      <h2 className="text-center text-xl text-blue-500">
        Loading Users...
      </h2>
    ) : (
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onClick={() => {
          console.log(user)
          setSelectedUser(user)
        }}
      />
    ))}
    </div>
    )}

    <UserDetails
    user={selectedUser}
    onClose={() => setSelectedUser(null)}
/>

  </div>
)

}

export default App
