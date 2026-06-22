import { cn } from '@/lib/utils'
import { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  hover?: boolean
}

export function Card({ children, hover = false, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-[#EBE7E0] shadow-sm',
        hover &&
          'hover:-translate-y-1 hover:shadow-lg transition-all duration-200',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
