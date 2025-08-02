import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router'
import { getSellerProducts } from '@/api/get-seller-products'
import { FilterProductsForm } from './filter-products-form'
import { ProductCard } from './product-card'

export function Products() {
  const [searchParams] = useSearchParams()

  const search = searchParams.get('search') ?? undefined
  const status =
    (searchParams.get('status') as 'available' | 'sold' | 'cancelled') ??
    undefined

  const { data } = useQuery({
    queryKey: ['products', 'me', search, status],
    queryFn: () => getSellerProducts({ search, status }),
  })

  return (
    <div className="flex h-[85dvh] justify-center pt-16">
      <div className="flex w-full max-w-[1230px] flex-col gap-10">
        <section>
          <h1 className="title-md pb-2 text-grayscale-500">Seus produtos</h1>
          <p className="body-sm">
            Acesse e gerencie a sua lista de produtos à venda
          </p>
        </section>
        <section className="flex w-full gap-6">
          <FilterProductsForm />

          <div className="grid w-full grid-cols-2 gap-4 pb-6">
            {data?.products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
