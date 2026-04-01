import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'pink' | 'green' | 'yellow' | 'brown'
  className?: string
}

export function Badge({ children, variant = 'pink', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold font-body uppercase tracking-wide',
        {
          'bg-brand-pink text-white': variant === 'pink',
          'bg-brand-green text-white': variant === 'green',
          'bg-brand-yellow text-brand-brown': variant === 'yellow',
          'bg-brand-brown text-brand-cream': variant === 'brown',
        },
        className
      )}
    >
      {children}
    </span>
  )
}
