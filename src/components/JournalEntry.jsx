import { useEffect, useRef, useState } from 'react'
import { useNotes } from '../context/NotesContext'

function JournalEntry() {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [category, setCategory] = useState('Personal')
  const [draftStatus, setDraftStatus] = useState('Start typing to auto-save your draft.')
  const { addNote } = useNotes()
  const inputRef = useRef(null)

  useEffect(() => {
    try {
      const savedDraft = window.localStorage.getItem('journal-draft')
      if (savedDraft) {
        const parsedDraft = JSON.parse(savedDraft)
        setTitle(parsedDraft.title || '')
        setText(parsedDraft.text || '')
        setCategory(parsedDraft.category || 'Personal')
      }
    } catch {
      // Ignore invalid stored draft data
    }

    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!title.trim() && !text.trim()) {
      setDraftStatus('Start typing to auto-save your draft.')
      return
    }

    const timer = window.setTimeout(() => {
      window.localStorage.setItem(
        'journal-draft',
        JSON.stringify({ title: title.trim(), text: text.trim(), category }),
      )
      setDraftStatus(`Draft auto-saved at ${new Date().toLocaleTimeString()}`)
    }, 500)

    return () => window.clearTimeout(timer)
  }, [title, text, category])

  function handleSave() {
    if (!title.trim() || !text.trim()) return

    addNote({
      title: title.trim(),
      text: text.trim(),
      category,
    })

    setTitle('')
    setText('')
    setCategory('Personal')
  }

  return (
    <section className="card">
      <div className="card-header">
        <h3>Quick journal</h3>
        <span>useEffect + useRef</span>
      </div>
      <label className="field-label" htmlFor="note-title">
        Title
      </label>
      <input
        id="note-title"
        ref={inputRef}
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Give your note a title"
      />
      <label className="field-label" htmlFor="note-category">
        Category
      </label>
      <select id="note-category" value={category} onChange={(event) => setCategory(event.target.value)}>
        <option>Personal</option>
        <option>Work</option>
        <option>Ideas</option>
      </select>
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Write a note about your day..."
      />
      <button className="primary-btn" onClick={handleSave}>
        Save note
      </button>
      <p className="saved-message">{draftStatus}</p>
    </section>
  )
}

export default JournalEntry
