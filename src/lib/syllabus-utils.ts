import { syllabus, type Week, type Day, type Task, type Subtopic } from '@/data/syllabus'

export interface DayInfo {
  week: Week
  day: Day
  globalDayIndex: number
}

// Calculate total days in the syllabus (each week has 7 days)
export const TOTAL_DAYS = syllabus.length * 7

// Get the day index for a specific day within a week
export function getGlobalDayIndex(weekId: number, dayStartDay: number): number {
  const weekIndex = syllabus.findIndex(w => w.id === weekId)
  if (weekIndex === -1) return 0
  return weekIndex * 7 + dayStartDay
}

// Get current day number (0-indexed, where 0 = today)
export function getCurrentDayNumber(): number {
  return 0 // Week 1 Day 1 = today, so current day is always 0
}

// Check if a day range includes today
export function isToday(weekId: number, startDay: number, endDay: number): boolean {
  const currentDay = getCurrentDayNumber()
  const dayStart = getGlobalDayIndex(weekId, startDay)
  const dayEnd = getGlobalDayIndex(weekId, endDay)
  return currentDay >= dayStart && currentDay <= dayEnd
}

// Check if a day range is in the past
export function isPastDay(weekId: number, endDay: number): boolean {
  const currentDay = getCurrentDayNumber()
  const dayEnd = getGlobalDayIndex(weekId, endDay)
  return dayEnd < currentDay
}

// Calculate progress for a week
export function calculateWeekProgress(
  week: Week,
  isCompleted: (taskId: string) => boolean
): number {
  let totalItems = 0
  let completedItems = 0

  for (const day of week.days) {
    for (const task of day.tasks) {
      totalItems++
      if (isCompleted(task.id)) completedItems++
      
      for (const subtopic of task.subtopics) {
        totalItems++
        if (isCompleted(subtopic.id)) completedItems++
      }
    }
  }

  return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0
}

// Calculate overall progress
export function calculateOverallProgress(
  isCompleted: (taskId: string) => boolean
): { done: number; total: number; percentage: number } {
  let total = 0
  let done = 0

  for (const week of syllabus) {
    for (const day of week.days) {
      for (const task of day.tasks) {
        total++
        if (isCompleted(task.id)) done++
        
        for (const subtopic of task.subtopics) {
          total++
          if (isCompleted(subtopic.id)) done++
        }
      }
    }
  }

  return {
    done,
    total,
    percentage: total > 0 ? Math.round((done / total) * 100) : 0,
  }
}

// Calculate days remaining
export function getDaysRemaining(): number {
  return TOTAL_DAYS - getCurrentDayNumber() - 1
}

export { syllabus, type Week, type Day, type Task, type Subtopic }
