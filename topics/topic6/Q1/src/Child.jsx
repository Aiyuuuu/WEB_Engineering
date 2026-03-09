function Child({ theme, toggleTheme }) {
  return (
    <div className={`child-box ${theme}`}>
      <h2>Child Component</h2>
      <p>Current Theme: <strong>{theme}</strong></p>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </div>
  )
}

export default Child
