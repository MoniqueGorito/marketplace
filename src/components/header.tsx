import {
  ChartHistogramFreeIcons,
  PackageFreeIcons,
  PlusSignFreeIcons,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from 'react-router'
import LogoOnly from '@/assets/LogoOnly.svg'
import { Avatar } from './ui/avatar'
import { NavLink } from './ui/nav-link'

export function Header() {
  return (
    <div className="border-b border-b-shape">
      <div className="flex h-16 items-center justify-between gap-6 px-6">
        <button type="button">
          <Link to="/">
            <img alt="" src={LogoOnly} />
          </Link>
        </button>
        <nav className="flex items-center gap-2">
          <NavLink to="/">
            <HugeiconsIcon
              className="size-5"
              color="currentColor"
              icon={ChartHistogramFreeIcons}
            />
            Dashboard
          </NavLink>

          <NavLink to="/products">
            <HugeiconsIcon
              className="size-5"
              color="currentColor"
              icon={PackageFreeIcons}
            />
            Produtos
          </NavLink>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            className="action-sm flex h-10 items-center gap-2 rounded-[10px] bg-orange-base px-4 text-white transition-all hover:bg-orange-dark"
            to="/products/new"
          >
            <HugeiconsIcon
              className="size-5"
              color="currentColor"
              icon={PlusSignFreeIcons}
            />
            Novo produto
          </Link>

          <Avatar />
        </div>
      </div>
    </div>
  )
}
