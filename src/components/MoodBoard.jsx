import { memo, useMemo } from 'react'

const MoodBoard = memo(function MoodBoard({ items, selectedMood, onMoodChange }) {
  const moodSummary = useMemo(() => {
    return items.filter((item) => item.mood === selectedMood).length
  }, [items, selectedMood])

  return (
    <section className="card">
      <div className="card-header">
        <h3>Mood board</h3>
        <span>{moodSummary} picks</span>
      </div>
      <div className="chip-row">
        {['happy', 'calm', 'creative'].map((mood) => (
          <button
            key={mood}
            className={selectedMood === mood ? 'chip active' : 'chip'}
            onClick={() => onMoodChange(mood)}
          >
            {mood}
          </button>
        ))}
      </div>
      <div className="mood-grid">
        {items
          .filter((item) => item.mood === selectedMood)
          .map((item) => (
            <div key={item.id} className="mood-item">
              <strong>{item.title}</strong>
              <p>{item.note}</p>
            </div>
          ))}
      </div>
    </section>
  )
})

export default MoodBoard
