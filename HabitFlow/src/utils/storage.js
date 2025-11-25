const KEY = 'habitflow.v1'

export function loadHabits() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch (e) {
    return null
  }
}

export function saveHabits(habits) {
  try {
    localStorage.setItem(KEY, JSON.stringify(habits))
  } catch (e) {
    // ignore
  }
}

export function clearHabits() {
  localStorage.removeItem(KEY)
}

