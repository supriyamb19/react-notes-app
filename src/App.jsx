import { NavLink, Route, Routes } from 'react-router-dom'
import { useNotes } from './hooks/useNotes'
import NotesPage from './pages/NotesPage'
import AboutPage from './pages/AboutPage'

export default function App() {
  const notes = useNotes()

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">N</span>
          <span>NoteNest</span>
        </NavLink>
        <nav className="navigation">
          <NavLink to="/" end>My Notes</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<NotesPage {...notes} />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <footer className="footer">Made with React · Your ideas, neatly organized.</footer>
    </div>
  )
}