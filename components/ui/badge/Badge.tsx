import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  size?: 'sm' | 'md'
  color?: 'primary' | 'success' | 'error' | 'warning' | 'light' | 'dark'
  startIcon?: ReactNode
  endIcon?: ReactNode
}

const colorClasses = {
  primary: 'bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400',
  success: 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500',
  error: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500',
  warning: 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-orange-400',
  light: 'bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-white/80',
  dark: 'bg-gray-500 text-white dark:bg-white/5 dark:text-white/80',
}

export default function Badge({
  children,
  size = 'md',
  color = 'primary',
  startIcon,
  endIcon,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${
        size === 'sm' ? 'px-2 py-0.5 text-theme-xs' : 'px-2.5 py-1 text-sm'
      } ${colorClasses[color]}`}
    >
      {startIcon}
      {children}
      {endIcon}
    </span>
  )
}
