import { zodResolver } from '@hookform/resolvers/zod'
import {
  AccessFreeIcons,
  ArrowRight02FreeIcons,
  CallFreeIcons,
  Mail02FreeIcons,
  User03FreeIcons,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import z from 'zod'
import { attachments } from '@/api/attachments'
import { signUp } from '@/api/sign-up'
import { Button } from '@/components/ui/button'
import { ImageUpload } from '@/components/ui/image-upload'
import { Input } from '@/components/ui/input'

const signUpForm = z
  .object({
    avatarId: z.string().nullable().optional(),
    name: z.string().min(1, { message: 'Informe seu nome completo.' }),
    phone: z.string().min(1, { message: 'Informe seu telefone.' }),
    email: z.email({ message: 'E-mail inválido.' }),
    password: z
      .string()
      .min(6, { message: 'A senha precisa ter pelo menos 6 caracteres.' }),
    passwordConfirmation: z
      .string()
      .min(6, { message: 'A senha precisa ter pelo menos 6 caracteres.' }),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: 'As senhas precisam ser iguais.',
    path: ['passwordConfirmation'],
  })

type SignUpForm = z.infer<typeof signUpForm>

export function SignUp() {
  const navigate = useNavigate()

  const { mutateAsync: uploadImage } = useMutation({
    mutationFn: attachments,
  })

  const { mutateAsync: createSeller } = useMutation({
    mutationFn: signUp,
  })

  const {
    register,
    handleSubmit,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm<SignUpForm>({
    resolver: zodResolver(signUpForm),
  })

  async function handleSignUp(data: SignUpForm) {
    try {
      const sanitizedData = {
        ...data,
        avatarId: data.avatarId ?? null, // Se for undefined, coloca null
      }

      await createSeller(sanitizedData)

      toast.success('Conta criada com sucesso.')
      navigate('/sign-in')
    } catch {
      toast.error('Houve um erro ao criar sua conta.')
    }
  }

  async function handleUploadImage(file: File | null) {
    try {
      if (!file) {
        return
      }

      const response = await uploadImage({ files: [file] })

      setValue('avatarId', response.data.attachments[0].id)

      toast.success('Imagem enviada com sucesso.')
    } catch {
      toast.error('Erro ao fazer upload da imagem.')
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-10">
      <div className="flex max-h-[90dvh] w-full max-w-[563px] justify-center overflow-auto rounded-4xl bg-white px-20 py-[4.5rem]">
        <section className="flex min-h-[600px] w-[403px] flex-col justify-between">
          <div className="flex flex-col gap-12 pb-12">
            <div>
              <h1 className="title-md pb-1 text-grayscale-500">
                Crie sua conta
              </h1>
              <p className="body-sm">
                Informe os seus dados pessoais e de acesso
              </p>
            </div>

            <form className="space-y-12" onSubmit={handleSubmit(handleSignUp)}>
              <div className="flex flex-col gap-5">
                <h2 className="title-sm text-grayscale-500">Perfil</h2>
                <div>
                  <ImageUpload
                    error={errors.avatarId?.message}
                    onFileSelect={handleUploadImage}
                  />
                </div>
                <div>
                  <Input
                    error={errors.name?.message}
                    icon={User03FreeIcons}
                    id="name"
                    label="Nome"
                    placeholder="Seu nome completo"
                    type="text"
                    {...register('name')}
                  />
                </div>
                <div>
                  <Input
                    error={errors.phone?.message}
                    icon={CallFreeIcons}
                    id="phone"
                    label="Telefone"
                    placeholder="(00) 00000-0000"
                    type="text"
                    {...register('phone')}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-5">
                <h2 className="title-sm text-grayscale-500">Acesso</h2>
                <div>
                  <Input
                    error={errors.email?.message}
                    icon={Mail02FreeIcons}
                    id="email"
                    label="E-mail"
                    placeholder="Seu e-mail cadastrado"
                    type="text"
                    {...register('email')}
                  />
                </div>
                <div>
                  <Input
                    error={errors.password?.message}
                    icon={AccessFreeIcons}
                    id="password"
                    label="Senha"
                    placeholder="Sua senha de acesso"
                    type="password"
                    {...register('password')}
                  />
                </div>
                <div>
                  <Input
                    error={errors.passwordConfirmation?.message}
                    icon={AccessFreeIcons}
                    id="passwordConfirmation"
                    label="Confirmar Senha"
                    placeholder="Confirme a senha"
                    type="password"
                    {...register('passwordConfirmation')}
                  />
                </div>
              </div>

              <div className="w-full">
                <Button
                  className="action-md flex h-14 w-full justify-between"
                  disabled={isSubmitting}
                  type="submit"
                >
                  Cadastrar
                  <HugeiconsIcon
                    className="size-6"
                    color="currentColor"
                    icon={ArrowRight02FreeIcons}
                  />
                </Button>
              </div>
            </form>

            <div className="space-y-5">
              <p className="text-base">Já tem uma conta?</p>
              <div className="w-full">
                <Button
                  className="action-md flex h-14 w-full justify-between"
                  variant={'outline'}
                >
                  <Link
                    className="flex w-full items-center justify-between"
                    to="/sign-in"
                  >
                    Acessar
                    <HugeiconsIcon
                      className="size-6"
                      color="currentColor"
                      icon={ArrowRight02FreeIcons}
                    />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
