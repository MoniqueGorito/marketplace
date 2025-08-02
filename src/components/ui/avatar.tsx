import { Logout01FreeIcons } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { getProfile } from '@/api/get-profile'
import { signOut } from '@/api/sign-out'

export function Avatar() {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)

  const { mutateAsync: signOutFn } = useMutation({
    mutationFn: signOut,
  })

  const { data } = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  })

  async function handleSignOut() {
    await signOutFn()
    navigate('/sign-in', { replace: true })
  }

  return (
    <button
      className="relative"
      onClick={() => setIsOpen(!isOpen)}
      type="button"
    >
      {data?.seller?.avatar?.url ? (
        <img
          alt={data?.seller?.name}
          className="h-12 w-12 rounded-xl object-cover hover:cursor-pointer"
          src={data?.seller?.avatar?.url}
        />
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-shape hover:cursor-pointer">
          <span className="title-md font-body font-medium text-orange-base">
            {data?.seller.name?.charAt(0).toUpperCase()}
          </span>
        </div>
      )}
      {isOpen && (
        <div className="absolute top-14 right-0 z-10 flex w-48 flex-col gap-5 rounded-md bg-white p-4 shadow-md">
          {data?.seller?.avatar?.url ? (
            <img
              alt={data?.seller?.name}
              className="h-8 w-8 rounded-lg object-cover"
              src={data?.seller?.avatar?.url}
            />
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-shape">
                <span className="title-sm font-body font-medium text-orange-base">
                  {data?.seller.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="body-sm font-body text-grayscale-300">
                {data?.seller.name}
              </span>
            </div>
          )}
          <div className="h-[1px] w-full bg-shape" />
          <button
            className="action-sm flex cursor-pointer items-center justify-between text-orange-base transition-all hover:text-orange-dark"
            onClick={handleSignOut}
            type="button"
          >
            Sair
            <HugeiconsIcon
              className="size-5"
              color="currentColor"
              icon={Logout01FreeIcons}
            />
          </button>
        </div>
      )}
    </button>
  )
}
