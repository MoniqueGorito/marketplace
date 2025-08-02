import { cn } from '@/lib/utils'

interface ProductTagProps extends React.HTMLAttributes<HTMLDivElement> {
  type: 'default' | 'available' | 'sold' | 'cancelled'
}

export function ProductTag({
  type,
  className,
  children,
  ...props
}: ProductTagProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full px-2 py-1',
        {
          'bg-blue-base': type === 'available',
          'bg-semantic-success': type === 'sold',
          'bg-grayscale-300': type === 'cancelled',
          'bg-grayscale-400': type === 'default',
        },
        className
      )}
      {...props}
    >
      <span className="label-sm font-body text-white">{children}</span>
    </div>
  )
}
