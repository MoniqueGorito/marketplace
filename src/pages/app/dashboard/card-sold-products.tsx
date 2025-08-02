import { SaleTag02FreeIcons } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useQuery } from '@tanstack/react-query'
import { GetNumberOfProductsSoldBySellerIn30Days } from '@/api/get-number-of-products-sold-by-seller-in-30-days'

export function CardSoldProducts() {
  const { data: numberOfProductsSold } = useQuery({
    queryKey: ['metrics', 'products-sold-in-30-days'],
    queryFn: GetNumberOfProductsSoldBySellerIn30Days,
  })

  return (
    <div className="flex h-28 w-60 items-center gap-4 rounded-[20px] bg-white p-3">
      <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-blue-light">
        <HugeiconsIcon
          className="size-10 text-blue-dark"
          icon={SaleTag02FreeIcons}
        />
      </div>
      <div>
        <h3 className="title-lg text-grayscale-400">
          {numberOfProductsSold?.amount ?? 0}
        </h3>
        <p className="body-xs w-4/5">Produtos vendidos</p>
      </div>
    </div>
  )
}
