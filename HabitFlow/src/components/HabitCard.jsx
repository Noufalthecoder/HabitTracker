import React from 'react'

function formatDateKey(d) {
  return d.toISOString().slice(0, 10)
}

function last7Days() {
  const arr = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    arr.push(formatDateKey(d))
  }
  return arr
}

export default function HabitCard({ habit, onToggleToday, onDelete }) {
  const todayKey = formatDateKey(new Date())
  const completedToday = !!habit.completions?.[todayKey]

  // compute streak (consecutive days ending today)
  let streak = 0
  const now = new Date()
  for (let i = 0; i < 365; i++) {
    const d = new Date(now)
    d.setDate(now.getDate() - i)
    const key = formatDateKey(d)
    if (habit.completions?.[key]) streak++
    else break
  }

  const days = last7Days()
  const completedCount = days.reduce((s, k) => s + (habit.completions?.[k] ? 1 : 0), 0)
  const pct = Math.round((completedCount / 7) * 100)

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-lg">{habit.emoji ? `${habit.emoji} ${habit.name}` : habit.name}</h3>
          <div className="text-sm text-gray-500">Streak: <span className="font-semibold">{streak} days</span></div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleToday(habit.id)}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${completedToday ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}
            aria-label={completedToday ? 'Mark today as not done' : 'Mark today as done'}>
            {completedToday ? 'Done ✓' : 'Mark Today'}
          </button>
          <button onClick={() => onDelete(habit.id)} className="text-red-500 text-sm" aria-label="Delete habit">Delete</button>
        </div>
      </div>

      <div>
        <div className="text-sm text-gray-600 mb-2">Weekly progress: {completedCount}/7</div>
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-gray-100 h-3 rounded-full overflow-hidden">
            <div className="h-3 bg-indigo-500 transition-all duration-500 ease-out" style={{ width: `${pct}%` }} />
          </div>
          <div className="text-sm text-gray-600 w-12 text-right">{pct}%</div>
        </div>
        <div className="flex gap-2 mt-3">
          {days.map((d) => (
            <div key={d} className={`w-6 h-6 rounded-full ${habit.completions?.[d] ? 'bg-indigo-600' : 'bg-gray-200'}`} title={d} />
          ))}
        </div>
      </div>
    </div>
  )
}
