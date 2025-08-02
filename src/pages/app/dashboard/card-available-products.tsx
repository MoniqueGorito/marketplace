import { Store04FreeIcons } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useQuery } from '@tanstack/react-query'
import { GetNumberOfProductsAvailableIn30Days } from '@/api/get-number-of-products-available-in-30-days'

export function CardAvailableProducts() {
  const { data: numberOfProductsAvailable } = useQuery({
    queryKey: ['metrics', 'products-available-in-30-days'],
    queryFn: GetNumberOfProductsAvailableIn30Days,
  })

  return (
    <div className="flex h-28 w-60 items-center gap-4 rounded-[20px] bg-white p-3">
      <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-blue-light">
        <HugeiconsIcon
          className="size-10 text-blue-dark"
          icon={Store04FreeIcons}
        />
      </div>
      <div>
        <h3 className="title-lg text-grayscale-400">
          {numberOfProductsAvailable?.amount ?? 0}
        </h3>
        <p className="body-xs">Produtos anunciados</p>
      </div>
    </div>
  )
}
