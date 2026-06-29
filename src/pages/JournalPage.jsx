import { useNotes } from '../context/NotesContext'

function JournalPage() {
  const { notes } = useNotes()

  return (
    <section className="page-stack">
      <div className="card">
        <div className="card-header">
          <h3>Journal archive</h3>
          <span>Saved notes by category</span>
        </div>
        <p className="journal-copy">
          Every saved note now appears here under the category you chose, so the journal feels useful instead of empty.
        </p>
      </div>

      <div className="journal-list">
        {notes.map((note) => (
          <article key={note.id} className="journal-item">
            <div className="card-header">
              <h4>{note.title}</h4>
              <span className="note-category">{note.category}</span>
            </div>
            <p>{note.text}</p>
            <small>{note.createdAt}</small>
          </article>
        ))}
      </div>
    </section>
  )
}

export default JournalPage
