function Navbar({ page, setPage }) {
  return (
    <nav className="navbar">
      <h2>SMC - College of Computer Studies</h2>

      <div className="nav-links">
        <button
          className={page === 'home' ? 'active' : ''}
          onClick={() => setPage('home')}
        >
          Home
        </button>

        <button
          className={page === 'register' ? 'active' : ''}
          onClick={() => setPage('register')}
        >
          Register
        </button>

        <button
          className={page === 'contact' ? 'active' : ''}
          onClick={() => setPage('contact')}
        >
          Contact
        </button>
      </div>
    </nav>
  )
}

export default Navbar