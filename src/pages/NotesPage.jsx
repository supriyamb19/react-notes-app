import { useState } from 'react'
import NoteCard from '../components/NoteCard'
import NoteForm from '../components/NoteForm'
import SearchBar from '../components/SearchBar'

export default function NotesPage({ notes, filteredNotes, search, setSearch, addNote, updateNote, deleteNote }) {
  const [editingNote, setEditingNote] = useState(null)

  function handleSave(title, content) {
    if (editingNote) {
      updateNote(editingNote.id, title, content)
      setEditingNote(null)
    } else {
      addNote(title, content)
    }
  }

  function handleDelete(id) {
    if (window.confirm('Delete this note?')) {
      deleteNote(id)
      if (editingNote?.id === id) setEditingNote(null)
    }
  }

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">YOUR PERSONAL SPACE</p>
          <h1>All your thoughts,<br /><span>in one place.</span></h1>
          <p className="hero-copy">Collect ideas, keep track of details, and find what matters.</p>
        </div>
        <div className="hero-art" aria-hidden="true"><span>✎</span><i /><b /></div>
      </section>

      <section className="workspace">
        <div className="left-column">
          <NoteForm editingNote={editingNote} onSave={handleSave} onCancel={() => setEditingNote(null)} />
        </div>
        <div className="right-column">
          <div className="notes-heading">
            <div>
              <p className="eyebrow">YOUR COLLECTION</p>
              <h2>My notes <span className="count">{notes.length}</span></h2>
            </div>
            <SearchBar value={search} onChange={setSearch} />
          </div>
          {filteredNotes.length > 0 ? (
            <div className="notes-grid">
              {filteredNotes.map(note => (
                <NoteCard key={note.id} note={note} onEdit={setEditingNote} onDelete={handleDelete} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">✧</div>
              <h3>{search ? 'No matching notes' : 'Your page is waiting'}</h3>
              <p>{search ? 'Try another keyword.' : 'Create your first note using the form.'}</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}