import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import HomePage from './components/HomePage'
import RegistrationForm from './components/RegistrationForm'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="app">
      <Navbar page={page} setPage={setPage} />

      <main>
        {page === 'home' && <HomePage setPage={setPage} />}
        {page === 'register' && <RegistrationForm />}
        {page === 'contact' && <Contact />}
      </main>

      <Footer />
    </div>
  )
}

export default App