import { useState } from 'react'
import { syllabus } from '@/lib/syllabus-utils'
import { useCompletedTasks } from '@/hooks/use-completed-tasks'
import { useTheme } from '@/hooks/use-theme'
import { Sidebar } from '@/components/sidebar'
import { StatsBar } from '@/components/stats-bar'
import { DayCard } from '@/components/day-card'
import { ThemeToggle } from '@/components/theme-toggle'
import { ScrollArea } from '@/components/ui/scroll-area'

export function App() {
  const [selectedWeek, setSelectedWeek] = useState(1)
  const { toggleTask, isCompleted } = useCompletedTasks()
  const { theme, toggleTheme } = useTheme()

  const currentWeek = syllabus.find(w => w.id === selectedWeek) || syllabus[0]

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-background">
      <Sidebar
        selectedWeek={selectedWeek}
        onSelectWeek={setSelectedWeek}
        isCompleted={isCompleted}
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-auto">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold">
              Week {currentWeek.id}: {currentWeek.title}
            </h2>
            <p className="text-sm text-muted-foreground">
              Month {currentWeek.month} &middot; {currentWeek.days.length} day{currentWeek.days.length !== 1 ? 's' : ''} of content
            </p>
          </div>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </header>

        {/* Stats Bar */}
        <div className="px-6 py-4 border-b bg-muted/30">
          <StatsBar isCompleted={isCompleted} />
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 min-h-0">
          <div className="p-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3">
              {currentWeek.days.map(day => (
                <DayCard
                  key={day.id}
                  weekId={currentWeek.id}
                  day={day}
                  isCompleted={isCompleted}
                  toggleTask={toggleTask}
                />
              ))}
            </div>
          </div>
        </ScrollArea>
      </main>
    </div>
  )
}
