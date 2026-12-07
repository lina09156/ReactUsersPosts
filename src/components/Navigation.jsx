function Navigation({ activeSection, onNavigate }) {
  const tabs = [
    { id: 'users', label: 'Пользователи' },
    { id: 'addUser', label: 'Добавить пользователя' }
  ]

  return (
    <nav className="navigation">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`nav-button ${activeSection === tab.id ? 'active' : ''}`}
          onClick={() => onNavigate(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}

export default Navigation