import React from 'react'
import HabitCard from './HabitCard'

export default function HabitList({ habits, onToggleToday, onDelete }) {
  if (!habits.length) return <div className="text-center text-gray-500">No habits yet — add one above.</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {habits.map((h) => (
        <HabitCard key={h.id} habit={h} onToggleToday={onToggleToday} onDelete={onDelete} />
      ))}
    </div>
  )
}
