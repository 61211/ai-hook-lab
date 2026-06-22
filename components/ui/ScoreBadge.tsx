import { cn } from '@/lib/utils'

interface ScoreBadgeProps {
  score: number
  className?: string
}

export function ScoreBadge({ score, className }: ScoreBadgeProps) {
  const color =
    score >= 8
      ? 'text-[#2D8A6E] bg-[#2D8A6E]/10'
      : score >= 5
      ? 'text-[#E17055] bg-[#E17055]/10'
      : 'text-[#B0AAA2] bg-[#B0AAA2]/10'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 text-xs font-semibold rounded-full',
        color,
        className
      )}
    >
      <span className="text-[10px]">点击欲</span>
      {score}/10
    </span>
  )
}
