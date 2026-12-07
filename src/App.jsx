import { useState } from 'react'
import Navigation from './components/Navigation.jsx'
import UsersList from './components/UsersList.jsx'
import AddUser from './components/AddUser.jsx'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('users')
  const [users, setUsers] = useState([])
  const [addedPosts, setAddedPosts] = useState({})

  const handleUserCreated = newUser => {
    const localUser = {
      ...newUser,
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`
    }
    setUsers(prev => [localUser, ...prev])
  }

  const handleAddPost = (userId, post) => {
    setAddedPosts(prev => ({
      ...prev,
      [userId]: [post, ...(prev[userId] || [])]
    }))
  }

  return (
    <div className="app">
      <Navigation activeSection={activeSection} onNavigate={setActiveSection} />
      <main className="main-content">
        {activeSection === 'users' && (
          <UsersList
            users={users}
            setUsers={setUsers}
            addedPosts={addedPosts}
            onAddPost={handleAddPost}
          />
        )}
        {activeSection === 'addUser' && <AddUser onUserCreated={handleUserCreated} />}
      </main>
    </div>
  )
}

export default App