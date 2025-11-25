import React, { useEffect, useState } from 'react'
import HabitForm from './components/HabitForm'
import HabitList from './components/HabitList'
import { loadHabits, saveHabits } from './utils/storage'
import { useRef } from 'react'

function makeId() {
  return Math.random().toString(36).slice(2, 9)
}

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

export default function App() {
  const [habits, setHabits] = useState([])

  useEffect(() => {
    const loaded = loadHabits()
    if (loaded && Array.isArray(loaded)) {
      setHabits(loaded)
    } else {
      // demo habits when nothing stored
      const demo = [
        {
          id: makeId(),
          name: 'Drink water',
          emoji: '💧',
          createdAt: new Date().toISOString(),
          completions: {}
        },
        {
          id: makeId(),
          name: 'Read 20 minutes',
          emoji: '📚',
          createdAt: new Date().toISOString(),
          completions: {}
        }
      ]
      setHabits(demo)
      // persist demo so users can interact and have it saved
      saveHabits(demo)
    }
  }, [])

  useEffect(() => {
    saveHabits(habits)
  }, [habits])

  function addHabit({ name, emoji }) {
    const newH = {
      id: makeId(),
      name,
      emoji: emoji || '',
      createdAt: new Date().toISOString(),
      completions: {}
    }
    setHabits((s) => [newH, ...s])
  }

  function toggleToday(id) {
    const key = todayKey()
    setHabits((current) =>
      current.map((h) => {
        if (h.id !== id) return h
        const done = !!h.completions?.[key]
        const next = { ...h, completions: { ...(h.completions || {}) } }
        if (done) delete next.completions[key]
        else next.completions[key] = true
        return next
      })
    )
  }

  function deleteHabit(id) {
    const ok = window.confirm('Delete this habit? This cannot be undone.')
    if (!ok) return
    setHabits((s) => s.filter((h) => h.id !== id))
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">HabitFlow — Simple Habit Tracker</h1>
          <p className="text-sm text-gray-600">Simple habit tracker — streaks, weekly progress, saved locally.</p>
        </header>

        <section className="mb-6 bg-white p-4 rounded-md shadow-sm">
          <HabitForm onAdd={addHabit} />
        </section>

        <section>
          <HabitList habits={habits} onToggleToday={toggleToday} onDelete={deleteHabit} />
        </section>
      </div>
    </div>
  )
}
