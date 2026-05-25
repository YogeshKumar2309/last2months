import { cn } from '@/lib/utils'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import {
  syllabus,
  calculateWeekProgress,
  type Week,
} from '@/lib/syllabus-utils'

interface SidebarProps {
  selectedWeek: number
  onSelectWeek: (weekId: number) => void
  isCompleted: (taskId: string) => boolean
}

export function Sidebar({ selectedWeek, onSelectWeek, isCompleted }: SidebarProps) {
  const month1Weeks = syllabus.filter(w => w.month === 1)
  const month2Weeks = syllabus.filter(w => w.month === 2)

  return (
    <aside className="w-full md:w-72 border-b md:border-b-0 md:border-r bg-sidebar shrink-0 flex flex-col h-full">
      <div className="p-4 border-b">
        <h1 className="text-xl font-bold text-sidebar-foreground">Syllabus Tracker</h1>
        <p className="text-sm text-muted-foreground mt-1">8-Week Learning Plan</p>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-3">
          {/* Month 1 */}
          <div className="mb-4">
            <Badge variant="secondary" className="mb-3 text-xs uppercase tracking-wide">
              Month 1
            </Badge>
            <div className="space-y-1">
              {month1Weeks.map(week => (
                <WeekItem
                  key={week.id}
                  week={week}
                  isSelected={selectedWeek === week.id}
                  onSelect={() => onSelectWeek(week.id)}
                  progress={calculateWeekProgress(week, isCompleted)}
                />
              ))}
            </div>
          </div>

          {/* Month 2 */}
          <div>
            <Badge variant="secondary" className="mb-3 text-xs uppercase tracking-wide">
              Month 2
            </Badge>
            <div className="space-y-1">
              {month2Weeks.map(week => (
                <WeekItem
                  key={week.id}
                  week={week}
                  isSelected={selectedWeek === week.id}
                  onSelect={() => onSelectWeek(week.id)}
                  progress={calculateWeekProgress(week, isCompleted)}
                />
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </aside>
  )
}

interface WeekItemProps {
  week: Week
  isSelected: boolean
  onSelect: () => void
  progress: number
}

function WeekItem({ week, isSelected, onSelect, progress }: WeekItemProps) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        'w-full text-left px-3 py-2.5 rounded-lg transition-all',
        'hover:bg-sidebar-accent',
        isSelected && 'bg-sidebar-accent ring-2 ring-sidebar-ring'
      )}
    >
      <div className="flex items-center justify-between mb-1">
        <span className={cn(
          'text-sm font-medium',
          isSelected ? 'text-sidebar-primary' : 'text-sidebar-foreground'
        )}>
          Week {week.id}
        </span>
        <span className={cn(
          'text-xs',
          progress === 100 ? 'text-success font-medium' : 'text-muted-foreground'
        )}>
          {progress}%
        </span>
      </div>
      <p className="text-xs text-muted-foreground truncate mb-2">{week.title}</p>
      <Progress value={progress} className="h-1" />
    </button>
  )
}
