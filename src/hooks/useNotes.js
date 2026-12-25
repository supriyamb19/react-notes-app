import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'notenest-notes-v1'

function readNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function useNotes() {
  const [notes, setNotes] = useState(readNotes)
  const [search, setSearch] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  const filteredNotes = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return notes
    return notes.filter(note =>
      `${note.title} ${note.content}`.toLowerCase().includes(term)
    )
  }, [notes, search])

  function addNote(title, content) {
    const note = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      title: title.trim(),
      content: content.trim(),
      updatedAt: new Date().toISOString()
    }
    setNotes(current => [note, ...current])
  }

  function updateNote(id, title, content) {
    setNotes(current => current.map(note =>
      note.id === id
        ? { ...note, title: title.trim(), content: content.trim(), updatedAt: new Date().toISOString() }
        : note
    ))
  }

  function deleteNote(id) {
    setNotes(current => current.filter(note => note.id !== id))
  }

  return { notes, filteredNotes, search, setSearch, addNote, updateNote, deleteNote }
}