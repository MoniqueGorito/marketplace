import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Controller, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import z from 'zod'
import { attachments } from '@/api/attachments'
import { createProduct } from '@/api/create-product'
import { getCategories } from '@/api/get-categories'
import { Button } from '@/components/ui/button'
import { ImageUpload } from '@/components/ui/image-upload'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

const newProductForm = z.object({
  title: z.string().min(1, { message: 'O título é obrigatório.' }),
  priceInCents: z.string().min(1, { message: 'O preço é obrigatório.' }),
  description: z.string().min(1, { message: 'A descrição é obrigatória.' }),
  categoryId: z.string().min(1, { message: 'A categoria é obrigatória.' }),
  attachmentsIds: z
    .array(z.string())
    .length(1, { message: 'A imagem é obrigatória.' }),
})

type NewProductForm = z.infer<typeof newProductForm>

export function NewProduct() {
  const navigate = useNavigate()

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm<NewProductForm>({
    resolver: zodResolver(newProductForm),
    defaultValues: {
      categoryId: '',
      attachmentsIds: [],
    },
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  })

  const { mutateAsync: uploadImage } = useMutation({
    mutationFn: attachments,
  })

  const { mutateAsync: createProductFn } = useMutation({
    mutationFn: createProduct,
  })

  async function handleCreateProduct(data: NewProductForm) {
    try {
      const sanitizedPriceString = data.priceInCents
        .replace(/\./g, '')
        .replace(',', '.')
      const convertedPriceInCents =
        Number.parseFloat(sanitizedPriceString) * 100

      await createProductFn({
        ...data,
        priceInCents: convertedPriceInCents,
      })

      navigate('/products')

      toast.success('Produto criado com sucesso.')
    } catch {
      toast.error('Houve um erro ao criar o produto.')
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
        <section>
          <h1 className="title-md pb-2 text-grayscale-500">Novo produto</h1>
          <p className="body-sm">
            Cadastre um produto para venda no marketplace
          </p>
        </section>
        <section className="flex w-full gap-6">
          <div className="h-full w-full max-w-sm">
            <ImageUpload
              className="h-80 w-full"
              error={errors.attachmentsIds?.message}
              label="Selecione a imagem do produto"
              onFileSelect={handleUploadImage}
            />
          </div>
          <div className="flex flex-1 flex-col gap-8 rounded-[20px] bg-white p-8">
            <h2 className="title-sm">Dados do produto</h2>
            <form
              className="space-y-12"
              onSubmit={handleSubmit(handleCreateProduct)}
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
                  Salvar e publicar
                </Button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  )
}
