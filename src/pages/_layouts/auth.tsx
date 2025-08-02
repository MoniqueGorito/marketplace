import { Outlet } from 'react-router'
import background from '../../assets/Background.png'
import logo from '../../assets/Logo.png'

export function AuthLayout() {
  return (
    <div className="grid min-h-screen grid-cols-2">
      <div className="flex h-full flex-col p-10">
        <div>
          <img alt="" className="w-64" src={logo} />
        </div>

        <div className="flex flex-1 items-center justify-center">
          <img alt="" src={background} />
        </div>
      </div>

      <div>
        <Outlet />
      </div>
    </div>
  )
}
