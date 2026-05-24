import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible'
import { type Day, type Task, isToday, isPastDay } from '@/lib/syllabus-utils'

interface DayCardProps {
  weekId: number
  day: Day
  isCompleted: (taskId: string) => boolean
  toggleTask: (taskId: string) => void
}

export function DayCard({ weekId, day, isCompleted, toggleTask }: DayCardProps) {
  const isTodayCard = isToday(weekId, day.startDay, day.endDay)
  const isPast = isPastDay(weekId, day.endDay)

  return (
    <Card
      className={cn(
        'transition-all',
        isTodayCard && 'today-glow border-primary',
        isPast && !isTodayCard && 'opacity-60'
      )}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">{day.label}</CardTitle>
            {isTodayCard && (
              <Badge variant="default" className="text-xs">
                Today
              </Badge>
            )}
          </div>
          <Badge variant="outline" className="text-xs font-normal">
            {day.tasks.length} {day.tasks.length === 1 ? 'topic' : 'topics'}
          </Badge>
        </div>
        <CardDescription>{day.subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {day.tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            isCompleted={isCompleted}
            toggleTask={toggleTask}
          />
        ))}
      </CardContent>
    </Card>
  )
}

interface TaskItemProps {
  task: Task
  isCompleted: (taskId: string) => boolean
  toggleTask: (taskId: string) => void
}

function TaskItem({ task, isCompleted, toggleTask }: TaskItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const hasSubtopics = task.subtopics.length > 0
  const taskCompleted = isCompleted(task.id)

  const depthColors = {
    master: 'bg-primary/10 text-primary border-primary/20',
    deep: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    touch: 'bg-muted text-muted-foreground border-muted',
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div className={cn(
        'rounded-lg border p-3 transition-colors',
        taskCompleted && 'bg-success/5 border-success/30'
      )}>
        <div className="flex items-start gap-3">
          <Checkbox
            checked={taskCompleted}
            onCheckedChange={() => toggleTask(task.id)}
            className="mt-0.5"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              {hasSubtopics ? (
                <CollapsibleTrigger className="flex items-center gap-1 hover:text-primary transition-colors">
                  {isOpen ? (
                    <ChevronDown className="size-4" />
                  ) : (
                    <ChevronRight className="size-4" />
                  )}
                  <span className={cn(
                    'font-medium text-sm',
                    taskCompleted && 'line-through text-muted-foreground'
                  )}>
                    {task.text}
                  </span>
                </CollapsibleTrigger>
              ) : (
                <span className={cn(
                  'font-medium text-sm',
                  taskCompleted && 'line-through text-muted-foreground'
                )}>
                  {task.text}
                </span>
              )}
              <Badge
                variant="outline"
                className={cn('text-xs capitalize', depthColors[task.depth])}
              >
                {task.depth}
              </Badge>
            </div>
          </div>
        </div>

        {hasSubtopics && (
          <CollapsibleContent className="mt-3 ml-7 space-y-2">
            {task.subtopics.map(subtopic => {
              const subtopicCompleted = isCompleted(subtopic.id)
              return (
                <div
                  key={subtopic.id}
                  className={cn(
                    'flex items-center gap-3 text-sm py-1.5 px-2 rounded-md transition-colors',
                    subtopicCompleted && 'bg-success/5'
                  )}
                >
                  <Checkbox
                    checked={subtopicCompleted}
                    onCheckedChange={() => toggleTask(subtopic.id)}
                  />
                  <span className={cn(
                    'text-muted-foreground',
                    subtopicCompleted && 'line-through'
                  )}>
                    {subtopic.text}
                  </span>
                </div>
              )
            })}
          </CollapsibleContent>
        )}
      </div>
    </Collapsible>
  )
}
