import { useState } from 'react'
import { createUser } from '../api/jsonplaceholder.js'

const INITIAL_FORM = {
  name: '',
  username: '',
  email: '',
  phone: '',
  website: ''
}

function AddUser({ onUserCreated }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)
  const [submitError, setSubmitError] = useState(null)

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) {
      newErrors.name = 'Имя обязательно для заполнения'
    }
    if (!form.username.trim()) {
      newErrors.username = 'Имя пользователя обязательно для заполнения'
    }
    if (!form.email.trim()) {
      newErrors.email = 'Email обязателен для заполнения'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Введите корректный email'
    }
    if (!form.phone.trim()) {
      newErrors.phone = 'Телефон обязателен для заполнения'
    }
    return newErrors
  }

  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
    if (submitError) setSubmitError(null)
    if (result) setResult(null)
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setSubmitting(true)
    setSubmitError(null)
    setResult(null)
    try {
      const response = await createUser(form)
      setResult(response)
      onUserCreated(response)
      setForm(INITIAL_FORM)
      setErrors({})
    } catch (err) {
      setSubmitError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h1 className="section-title">Добавить пользователя</h1>
      {result && (
        <div className="success">
          Пользователь успешно создан. ID: {result.id}, Имя: {result.name}, Email: {result.email}
        </div>
      )}
      {submitError && (
        <div className="error">Ошибка отправки: {submitError}</div>
      )}
      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-field">
          <label htmlFor="name">Имя *</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            disabled={submitting}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="username">Имя пользователя *</label>
          <input
            id="username"
            name="username"
            type="text"
            value={form.username}
            onChange={handleChange}
            disabled={submitting}
          />
          {errors.username && <span className="field-error">{errors.username}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            disabled={submitting}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="phone">Телефон *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            disabled={submitting}
          />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="website">Сайт</label>
          <input
            id="website"
            name="website"
            type="text"
            value={form.website}
            onChange={handleChange}
            disabled={submitting}
          />
        </div>
        <button type="submit" className="submit-button" disabled={submitting}>
          {submitting ? 'Отправка...' : 'Создать пользователя'}
        </button>
      </form>
    </div>
  )
}

export default AddUser