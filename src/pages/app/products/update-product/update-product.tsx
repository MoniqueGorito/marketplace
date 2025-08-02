import { zodResolver } from '@hookform/resolvers/zod'
import {
  Tick02FreeIcons,
  UnavailableFreeIcons,
} from '@hugeicons/core-free-icons'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router'
import { toast } from 'sonner'
import z from 'zod'
import { attachments } from '@/api/attachments'
import { getCategories } from '@/api/get-categories'
import { getProductById } from '@/api/get-product-by-id'
import { updateProduct } from '@/api/update-product'
import { updateProductStatus } from '@/api/update-product-status'
import { ProductTag } from '@/components/product-tag'
import { Button } from '@/components/ui/button'
import Icon from '@/components/ui/icon'
import { ImageUpload } from '@/components/ui/image-upload'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { queryClient } from '@/lib/react-query'
import { formatCentsInReal } from '@/utils/format-cents-in-real'
import { transformProductStatusInPortuguese } from '@/utils/transform-product-status-portuguese'

const updateProductForm = z.object({
  title: z.string().min(1, { message: 'O título é obrigatório.' }),
  priceInCents: z.string().min(1, { message: 'O preço é obrigatório.' }),
  description: z.string().min(1, { message: 'A descrição é obrigatória.' }),
  categoryId: z.string().min(1, { message: 'A categoria é obrigatória.' }),
  attachmentsIds: z
    .array(z.string())
    .length(1, { message: 'A imagem é obrigatória.' }),
})

type UpdateProductForm = z.infer<typeof updateProductForm>

export function UpdateProduct() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [defaultImage, setDefaultImage] = useState<string | null>(null)

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { isSubmitting, errors },
  } = useForm<UpdateProductForm>({
    resolver: zodResolver(updateProductForm),
  })

  const { data } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById({ id: id ?? '' }),
    enabled: !!id,
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  })

  const { mutateAsync: uploadImage } = useMutation({
    mutationFn: attachments,
  })

  const { mutateAsync: updateProductFn } = useMutation({
    mutationFn: updateProduct,
  })

  const { mutateAsync: updateProductStatusFn } = useMutation({
    mutationFn: updateProductStatus,
  })

  useEffect(() => {
    if (data && categories) {
      reset({
        title: data?.product.title,
        description: data?.product.description,
        categoryId: data?.product.category.id,
        priceInCents: formatCentsInReal(data?.product.priceInCents),
        attachmentsIds: data?.product.attachments.map(
          (item: { id: string }) => item.id
        ),
      })
      setDefaultImage(data?.product.attachments[0].url)
    }
  }, [data, reset, categories])

  async function handleUpdateProduct(formData: UpdateProductForm) {
    try {
      if (!id) {
        return
      }

      const sanitizedPriceString = formData.priceInCents
        .replace(/\./g, '')
        .replace(',', '.')
      const convertedPriceInCents =
        Number.parseFloat(sanitizedPriceString) * 100

      await updateProductFn({
        ...formData,
        id,
        priceInCents: convertedPriceInCents,
      })

      navigate('/products')

      toast.success('Produto atualizado com sucesso.')
    } catch {
      toast.error('Houve um erro ao atualizar o produto.')
    }
  }

  async function handleSellProduct() {
    try {
      if (!id) {
        return
      }

      await updateProductStatusFn({ id, status: 'sold' })

      await queryClient.invalidateQueries({ queryKey: ['product', id] })

      toast.success('Produto marcado como vendido com sucesso.')
    } catch {
      toast.error('Houve um erro ao marcar o produto como vendido.')
    }
  }

  async function handleDisableProduct() {
    try {
      if (!id) {
        return
      }

      await updateProductStatusFn({ id, status: 'cancelled' })

      await queryClient.invalidateQueries({ queryKey: ['product', id] })

      toast.success('Produto desativado com sucesso.')
    } catch {
      toast.error('Houve um erro ao desativar o produto.')
    }
  }

  async function handleEnableProduct() {
    try {
      if (!id) {
        return
      }

      await updateProductStatusFn({ id, status: 'available' })

      await queryClient.invalidateQueries({ queryKey: ['product', id] })

      toast.success('Produto reativado com sucesso.')
    } catch {
      toast.error('Houve um erro ao reativar o produto.')
    }
  }

  async function handleUploadImage(file: File | null) {
    try {
      if (!file) {
        return
      }

      const response = await uploadImage({ files: [file] })

      setValue(
        'attachmentsIds',
        response.data.attachments.map((item: { id: string }) => item.id)
      )

      toast.success('Imagem enviada com sucesso.')
    } catch {
      toast.error('Erro ao fazer upload da imagem.')
    }
  }

  return (
    <div className="flex h-[85dvh] justify-center pt-16">
      <div className="flex w-full max-w-[1230px] flex-col gap-10">
        <section className="flex items-end justify-between pb-2">
          <div>
            <h1 className="title-md text-grayscale-500">Editar produto</h1>
            <p className="body-sm">
              Gerencie as informações do produto cadastrado
            </p>
          </div>
          <div className="flex items-end gap-4">
            {data?.product.status !== 'sold' &&
              data?.product.status !== 'cancelled' && (
                <Button
                  className="action-sm"
                  onClick={handleSellProduct}
                  variant={'link'}
                >
                  <Icon className="size-5" name={Tick02FreeIcons} />
                  Marcar como vendido
                </Button>
              )}
            {data?.product.status !== 'sold' && (
              <Button
                className="action-sm"
                onClick={
                  data?.product.status === 'cancelled'
                    ? handleEnableProduct
                    : handleDisableProduct
                }
                variant={'link'}
              >
                <Icon className="size-5" name={UnavailableFreeIcons} />
                {data?.product.status === 'cancelled'
                  ? 'Reativar anúncio'
                  : 'Desativar anúncio'}
              </Button>
            )}
          </div>
        </section>
        <section className="flex w-full gap-6">
          <div className="h-full w-full max-w-sm">
            <ImageUpload
              className="h-80 w-full"
              defaultValue={defaultImage}
              error={errors.attachmentsIds?.message}
              label="Selecione a imagem do produto"
              onFileSelect={handleUploadImage}
            />
          </div>
          <div className="flex flex-1 flex-col gap-8 rounded-[20px] bg-white p-8">
            <div className="flex items-center justify-between">
              <h2 className="title-sm">Dados do produto</h2>
              <ProductTag type={data?.product.status ?? 'default'}>
                {transformProductStatusInPortuguese(
                  data?.product.status ?? 'default'
                )}
              </ProductTag>
            </div>
            <form
              className="space-y-12"
              onSubmit={handleSubmit(handleUpdateProduct)}
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-5">
                  <Input
                    error={errors.title?.message}
                    label="Título"
                    placeholder="Nome do produto"
                    {...register('title')}
                  />
                  <Input
                    currency
                    error={errors.priceInCents?.message}
                    label="Valor"
                    placeholder="0,00"
                    {...register('priceInCents')}
                  />
                </div>

                <Textarea
                  error={errors.description?.message}
                  label="Descrição"
                  placeholder="Escreva detalhes sobre o produto, tamanho, características"
                  rows={4}
                  {...register('description')}
                />

                <div>
                  <Controller
                    control={control}
                    name="categoryId"
                    render={({ field }) => (
                      <Select
                        error={errors.categoryId?.message}
                        label="Categoria"
                        onChange={field.onChange}
                        options={categories || []}
                        value={field.value}
                      />
                    )}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  className="action-md flex h-14 w-full"
                  onClick={() => navigate(-1)}
                  type="button"
                  variant={'outline'}
                >
                  Cancelar
                </Button>

                <Button
                  className="action-md flex h-14 w-full"
                  disabled={isSubmitting}
                  type="submit"
                >
                  Salvar e atualizar
                </Button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  )
}
