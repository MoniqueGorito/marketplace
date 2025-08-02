import { useNavigate } from 'react-router'
import type { SellerProduct } from '@/api/get-seller-products'
import { ProductTag } from '@/components/product-tag'
import { formatCentsInReal } from '@/utils/format-cents-in-real'
import { transformProductStatusInPortuguese } from '@/utils/transform-product-status-portuguese'

export function ProductCard({ ...product }: SellerProduct) {
  const navigate = useNavigate()

  function handleNavigateToProductDetails() {
    navigate(`/products/${product.id}`)
  }

  return (
    <button
      className="flex flex-col gap-1 rounded-2xl border-2 border-transparent bg-white p-1 transition-colors hover:cursor-pointer hover:border-blue-base"
      onClick={handleNavigateToProductDetails}
      type="button"
    >
      <div className="relative">
        <img
          alt=""
          className="h-36 w-full rounded-2xl object-cover"
          src={product.attachments[0].url}
        />
        <div className="absolute top-2 right-2 flex items-center gap-1">
          <ProductTag type={product.status}>
            {transformProductStatusInPortuguese(product.status)}
          </ProductTag>
          <ProductTag type="default">{product.category.title}</ProductTag>
        </div>
      </div>

      <div className="flex flex-col gap-2 p-3">
        <div className="flex items-center justify-between gap-3">
          <p className="subtitle truncate font-body text-grayscale-400">
            {product.title}
          </p>
          <p className="title-sm font-bold font-title text-grayscale-500">
            <span className="label-md mr-1 font-body text-grayscale-500">
              R$
            </span>
            {formatCentsInReal(product.priceInCents)}
          </p>
        </div>
        <span className="body-sm line-clamp-2 text-left font-body text-grayscale-300">
          {product.description}
        </span>
      </div>
    </button>
  )
}
