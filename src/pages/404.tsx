import { Link } from 'react-router'

import notFound from '../assets/404.png'

export function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-2">
      <img alt="404" className="h-2/5 opacity-60" src={notFound} />
      <h1 className="font-bold text-4xl text-grayscale-300">
        Página não encontrada
      </h1>
      <p className="text-grayscale-300">
        Voltar para o{' '}
        <Link className="text-orange-base" to="/">
          Dashboard
        </Link>
      </p>
    </div>
  )
}
