import { zodResolver } from '@hookform/resolvers/zod'
import {
  SaleTag02FreeIcons,
  Search01FreeIcons,
} from '@hugeicons/core-free-icons'
import { Controller, useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

const PRODUCT_STATUS = [
  {
    value: 'available',
    label: 'Anunciado',
  },
  {
    value: 'sold',
    label: 'Vendido',
  },
  {
    value: 'cancelled',
    label: 'Cancelado',
  },
]

const filterProductsForm = z.object({
  search: z.string().optional(),
  status: z.enum(['available', 'sold', 'cancelled']).nullable(),
})

type FilterProductsForm = z.infer<typeof filterProductsForm>

export function FilterProductsForm() {
  const [searchParams, setSearchParams] = useSearchParams()

  const {
    register,
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<FilterProductsForm>({
    defaultValues: {
      search: searchParams.get('search') ?? '',
      status:
        (searchParams.get('status') as
          | 'available'
          | 'sold'
          | 'cancelled'
          | null) ?? null,
    },
    resolver: zodResolver(filterProductsForm),
  })

  function handleSearch(data: FilterProductsForm) {
    setSearchParams((params) => {
      params.delete('search')
      params.delete('status')

      if (data.search) {
        params.set('search', data.search)
      }

      if (data.status) {
        params.set('status', data.status)
      }

      return params
    })
  }

  return (
    <div className="flex h-min w-full max-w-[327px] flex-col gap-6 rounded-[20px] bg-white p-8">
      <h2 className="title-sm">Filtrar</h2>
      <form className="space-y-12" onSubmit={handleSubmit(handleSearch)}>
        <div className="flex flex-col gap-5">
          <Input
            error={errors.search?.message}
            icon={Search01FreeIcons}
            id="search"
            placeholder="Pesquisar"
            {...register('search')}
          />

          <div>
            <Controller
              control={control}
              name="status"
              render={({ field }) => (
                <Select
                  error={errors.status?.message}
                  icon={SaleTag02FreeIcons}
                  onChange={field.onChange}
                  options={PRODUCT_STATUS}
                  value={field.value}
                />
              )}
            />
          </div>
        </div>

        <div>
          <Button
            className="action-md flex h-14 w-full"
            disabled={isSubmitting}
            type="submit"
          >
            Aplicar filtro
          </Button>
        </div>
      </form>
    </div>
  )
}
