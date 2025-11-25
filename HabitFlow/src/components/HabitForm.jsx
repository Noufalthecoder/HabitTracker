import React, { useState } from 'react'

export default function HabitForm({ onAdd }) {
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('')

  function submit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onAdd({ name: trimmed, emoji: emoji.trim() })
    setName('')
    setEmoji('')
  }

  return (
    <form onSubmit={submit} className="flex gap-2" aria-label="Add habit form">
      <input
        className="w-16 px-3 py-2 rounded-md border border-gray-200 shadow-sm focus:outline-none text-xl text-center"
        placeholder="🙂"
        value={emoji}
        onChange={(e) => setEmoji(e.target.value)}
        aria-label="Emoji (optional)"
      />
      <input
        className="flex-1 px-3 py-2 rounded-md border border-gray-200 shadow-sm focus:outline-none"
        placeholder="Add a habit (e.g. Drink water)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-label="Habit name"
      />
      <button aria-label="Add habit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Add</button>
    </form>
  )
}
