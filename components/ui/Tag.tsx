import { cn } from '@/lib/utils'

interface TagProps {
  label: string
  className?: string
}

export function Tag({ label, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-block px-2.5 py-0.5 text-xs font-medium rounded-full bg-[#F2EFE9] text-[#8E8A82]',
        className
      )}
    >
      {label}
    </span>
  )
}
