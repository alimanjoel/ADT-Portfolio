import Button from './Button'

function HomePage({ setPage }) {
  return (
    <section className="page-section">
      <div className="card">
        <h1>Hello! Welcome to CCS!</h1>

        <p>
          Ignatian Virtue. Digital Innovation. Global Excellence.
        </p>
        <br></br>
        <Button onClick={() => setPage('register')}>
          Register Now
        </Button>
      </div>
    </section>
  )
}

export default HomePage