import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'bg-[#EBE7E0] rounded-xl overflow-hidden relative',
        'after:absolute after:inset-0 after:-translate-x-full',
        'after:bg-gradient-to-r after:from-transparent after:via-white/60 after:to-transparent',
        'after:animate-[shimmer_1.5s_infinite]',
        className
      )}
    />
  )
}
