import { useMemo, useState } from 'react'
import MoodBoard from '../components/MoodBoard'
import JournalEntry from '../components/JournalEntry'

const moodItems = [
  { id: 1, mood: 'happy', title: 'Sunny walk', note: 'A bright morning and a calm playlist.' },
  { id: 2, mood: 'calm', title: 'Tea break', note: 'A slow reset before the next task.' },
  { id: 3, mood: 'creative', title: 'Idea sketch', note: 'A quick wireframe for a future project.' },
  { id: 4, mood: 'happy', title: 'Good news', note: 'A small win that made the day feel lighter.' },
  { id: 5, mood: 'calm', title: 'Reading time', note: 'A few pages before bed.' },
  { id: 6, mood: 'creative', title: 'Color test', note: 'Trying new palettes for a layout mockup.' },
]

function HomePage() {
  const [selectedMood, setSelectedMood] = useState('happy')

  const featuredItem = useMemo(() => {
    return moodItems.find((item) => item.mood === selectedMood) ?? moodItems[0]
  }, [selectedMood])

  return (
    <div className="page-stack">
      <section className="hero-banner">
        <div>
          <p className="eyebrow">React practice showcase</p>
          <h2>A notes and journal app that demonstrates layout, state, routing, and side effects in one place.</h2>
        </div>
        <div className="hero-badge">
          <strong>{featuredItem.title}</strong>
          <p>{featuredItem.note}</p>
        </div>
      </section>

      <div className="grid-two">
        <MoodBoard items={moodItems} selectedMood={selectedMood} onMoodChange={setSelectedMood} />
        <JournalEntry />
      </div>
    </div>
  )
}

export default HomePage
