import { useEffect, useState } from 'react'
import { fetchUserPosts } from '../api/jsonplaceholder.js'

function UserPosts({ userId, userName, addedPosts, onAddPost }) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [newPostTitle, setNewPostTitle] = useState('')
  const [newPostBody, setNewPostBody] = useState('')
  const [postError, setPostError] = useState(null)

  useEffect(() => {
    if (typeof userId === 'string' && userId.startsWith('local-')) {
      setPosts([])
      setLoading(false)
      setError(null)
      return
    }
    let cancelled = false
    setLoading(true)
    setError(null)
    setPosts([])
    fetchUserPosts(userId)
      .then(data => {
        if (!cancelled) setPosts(data)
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
  }, [userId])

  const allPosts = [...addedPosts, ...posts]

  const handleAddPost = e => {
    e.preventDefault()
    if (!newPostTitle.trim()) {
      setPostError('Введите заголовок поста')
      return
    }
    if (!newPostBody.trim()) {
      setPostError('Введите текст поста')
      return
    }
    const newPost = {
      userId,
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title: newPostTitle.trim(),
      body: newPostBody.trim()
    }
    onAddPost(userId, newPost)
    setNewPostTitle('')
    setNewPostBody('')
    setPostError(null)
  }

  return (
    <div className="user-posts">
      <h4>Посты пользователя: {userName}</h4>
      <form onSubmit={handleAddPost} className="add-post-form">
        <input
          type="text"
          placeholder="Заголовок поста"
          value={newPostTitle}
          onChange={e => setNewPostTitle(e.target.value)}
        />
        <textarea
          placeholder="Текст поста"
          value={newPostBody}
          onChange={e => setNewPostBody(e.target.value)}
          rows={2}
        />
        {postError && <span className="field-error">{postError}</span>}
        <button type="submit" className="add-post-button">Добавить пост</button>
      </form>
      {loading && <div className="loading">Загрузка постов...</div>}
      {error && <div className="error">Ошибка загрузки постов: {error}</div>}
      {!loading && !error && allPosts.length === 0 && (
        <div className="empty">У этого пользователя нет постов</div>
      )}
      {!loading && !error && allPosts.length > 0 && (
        <ul className="posts">
          {allPosts.map(post => (
            <li key={post.id} className="post">
              <h5>{post.title}</h5>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default UserPosts