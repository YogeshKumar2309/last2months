import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'syllabus-completed-tasks'

export function useCompletedTasks() {
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(() => {
    if (typeof window === 'undefined') return new Set()
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? new Set(JSON.parse(stored)) : new Set()
    } catch {
      return new Set()
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedTasks]))
    } catch {
      // Ignore localStorage errors
    }
  }, [completedTasks])

  const toggleTask = useCallback((taskId: string) => {
    setCompletedTasks(prev => {
      const next = new Set(prev)
      if (next.has(taskId)) {
        next.delete(taskId)
      } else {
        next.add(taskId)
      }
      return next
    })
  }, [])

  const isCompleted = useCallback((taskId: string) => {
    return completedTasks.has(taskId)
  }, [completedTasks])

  return { completedTasks, toggleTask, isCompleted }
}
