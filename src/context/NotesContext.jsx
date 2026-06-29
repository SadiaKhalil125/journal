import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const NotesContext = createContext(null)

const STORAGE_KEY = 'react-practice-notes'

const defaultNotes = [
  {
    id: 1,
    title: 'Morning reflection',
    text: 'A calm start helps the whole day feel more intentional.',
    category: 'Personal',
    createdAt: 'Today',
  },
]

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => {
    try {
      const savedNotes = window.localStorage.getItem(STORAGE_KEY)
      return savedNotes ? JSON.parse(savedNotes) : defaultNotes
    } catch {
      return defaultNotes
    }
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  const addNote = (note) => {
    const newNote = {
      ...note,
      id: Date.now(),
      createdAt: new Date().toLocaleString(),
    }

    setNotes((current) => [newNote, ...current])
  }

  const value = useMemo(() => ({ notes, addNote }), [notes])

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
}

export function useNotes() {
  const context = useContext(NotesContext)

  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider')
  }

  return context
}
