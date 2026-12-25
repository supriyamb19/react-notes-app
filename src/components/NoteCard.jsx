export default function NoteCard({ note, onEdit, onDelete }) {
  const date = new Date(note.updatedAt).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric'
  })

  return (
    <article className="note-card">
      <div className="note-card-top">
        <span className="note-dot" />
        <span className="note-date">Updated {date}</span>
      </div>
      <h3>{note.title}</h3>
      <p className="note-content">{note.content}</p>
      <div className="note-actions">
        <button type="button" className="small-button" onClick={() => onEdit(note)}>Edit</button>
        <button type="button" className="small-button delete-button" onClick={() => onDelete(note.id)}>Delete</button>
      </div>
    </article>
  )
}