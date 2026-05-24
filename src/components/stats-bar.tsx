import { CheckCircle2, Calendar, Target } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { calculateOverallProgress, getDaysRemaining } from '@/lib/syllabus-utils'

interface StatsBarProps {
  isCompleted: (taskId: string) => boolean
}

export function StatsBar({ isCompleted }: StatsBarProps) {
  const { done, total, percentage } = calculateOverallProgress(isCompleted)
  const daysRemaining = getDaysRemaining()

  return (
    <Card className="border-primary/20 bg-card/80 backdrop-blur-sm">
      <CardContent className="py-3">
        <div className="flex items-center justify-between gap-6 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center size-10 rounded-lg bg-success/10">
              <CheckCircle2 className="size-5 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tasks Done</p>
              <p className="text-lg font-semibold">
                {done} <span className="text-muted-foreground font-normal">/ {total}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-1 max-w-xs">
            <div className="flex items-center justify-center size-10 rounded-lg bg-primary/10">
              <Target className="size-5 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm text-muted-foreground">Overall Progress</p>
                <p className="text-sm font-semibold">{percentage}%</p>
              </div>
              <Progress value={percentage} className="h-2" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center size-10 rounded-lg bg-accent">
              <Calendar className="size-5 text-accent-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Days Left</p>
              <p className="text-lg font-semibold">{daysRemaining}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
