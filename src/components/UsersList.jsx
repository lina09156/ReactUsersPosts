import { useEffect, useState } from 'react'
import UserPosts from './UserPosts.jsx'
import { fetchUsers } from '../api/jsonplaceholder.js'

function UsersList({ users, setUsers, addedPosts, onAddPost }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedUserId, setSelectedUserId] = useState(null)

  useEffect(() => {
    if (users.length > 0) return
    let cancelled = false
    setLoading(true)
    setError(null)
    fetchUsers()
      .then(data => {
        if (cancelled) return
        const unique = Array.from(new Map(data.map(u => [u.id, u])).values())
        setUsers(unique)
      })
      .catch(err => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [users.length, setUsers])

  const handleTogglePosts = userId => {
    setSelectedUserId(prev => (prev === userId ? null : userId))
  }

  if (loading) {
    return <div className="loading">Загрузка пользователей...</div>
  }

  if (error) {
    return <div className="error">Ошибка: {error}</div>
  }

  if (users.length === 0) {
    return <div className="empty">Пользователи не найдены</div>
  }

  return (
    <div>
      <h1 className="section-title">Пользователи</h1>
      <ul className="users-list">
        {users.map(user => (
          <li key={user.id} className="user-card">
            <div className="user-info">
              <h3>{user.name}</h3>
              <p>Email: {user.email}</p>
              <p>Телефон: {user.phone}</p>
              <p>Сайт: {user.website}</p>
            </div>
            <button
              className={`view-posts-button ${selectedUserId === user.id ? 'active' : ''}`}
              onClick={() => handleTogglePosts(user.id)}
            >
              {selectedUserId === user.id ? 'Скрыть посты' : 'Показать посты'}
            </button>
            {selectedUserId === user.id && (
              <UserPosts
                userId={user.id}
                userName={user.name}
                addedPosts={addedPosts[user.id] || []}
                onAddPost={onAddPost}
              />
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UsersList