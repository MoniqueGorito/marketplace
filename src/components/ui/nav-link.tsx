import { Link, type LinkProps, useLocation } from 'react-router'
import { cn } from '@/lib/utils'

export type NavLinkProps = LinkProps

export function NavLink(props: NavLinkProps) {
  const { pathname } = useLocation()

  return (
    <Link
      className={cn(
        'flex h-10 items-center gap-2 rounded-[10px] px-4 transition-all',
        {
          'action-sm bg-shape text-orange-base': pathname === props.to,
          'body-sm hover:text-orange-dark': pathname !== props.to,
        }
      )}
      data-current={pathname === props.to}
      {...props}
    />
  )
}
