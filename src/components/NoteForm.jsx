import { useEffect, useState } from 'react'

export default function NoteForm({ editingNote, onSave, onCancel }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    setTitle(editingNote?.title ?? '')
    setContent(editingNote?.content ?? '')
  }, [editingNote])

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim() || !content.trim()) return
    onSave(title, content)
    setTitle('')
    setContent('')
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingNote ? 'UPDATE YOUR NOTE' : 'CAPTURE AN IDEA'}</p>
          <h2>{editingNote ? 'Edit note' : 'Create a note'}</h2>
        </div>
        {editingNote && <button type="button" className="text-button" onClick={onCancel}>Cancel</button>}
      </div>
      <label htmlFor="note-title">Title</label>
      <input id="note-title" value={title} onChange={e => setTitle(e.target.value)} placeholder="Give your note a title" maxLength="80" required />
      <label htmlFor="note-content">Your note</label>
      <textarea id="note-content" value={content} onChange={e => setContent(e.target.value)} placeholder="Write down your thoughts..." rows="5" required />
      <button className="primary-button" type="submit">{editingNote ? 'Save changes' : '＋ Add note'}</button>
    </form>
  )
}