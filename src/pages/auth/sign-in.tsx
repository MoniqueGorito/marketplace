import { zodResolver } from '@hookform/resolvers/zod'
import {
  AccessFreeIcons,
  ArrowRight02FreeIcons,
  Mail02FreeIcons,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import z from 'zod'
import { signIn } from '@/api/sign-in'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const signInForm = z.object({
  email: z.email({ message: 'E-mail inválido.' }),
  password: z.string().min(1, { message: 'A senha é obrigatória.' }),
})

type SignInForm = z.infer<typeof signInForm>

export function SignIn() {
  const navigate = useNavigate()

  const { mutateAsync: authenticate } = useMutation({
    mutationFn: signIn,
  })

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<SignInForm>({
    resolver: zodResolver(signInForm),
  })

  async function handleSignIn(data: SignInForm) {
    try {
      await authenticate(data)

      navigate('/')
    } catch {
      toast.error('Credenciais inválidas.')
    }
  }

  return (
    <div className="flex h-full flex-col items-center justify-center p-10">
      <div className="flex w-full max-w-[563px] justify-center rounded-4xl bg-white px-20 py-[4.5rem]">
        <section className="flex min-h-[600px] w-[403px] flex-col justify-between">
          <div className="flex flex-col gap-12">
            <div>
              <h1 className="title-md pb-1 text-grayscale-500">
                Acesse sua conta
              </h1>
              <p className="body-sm">Informe seu e-mail e senha para entrar</p>
            </div>

            <form className="space-y-12" onSubmit={handleSubmit(handleSignIn)}>
              <div className="flex flex-col gap-5">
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
              </div>

              <div className="w-full">
                <Button
                  className="action-md flex h-14 w-full justify-between"
                  disabled={isSubmitting}
                  type="submit"
                >
                  Acessar
                  <HugeiconsIcon
                    className="size-6"
                    color="currentColor"
                    icon={ArrowRight02FreeIcons}
                  />
                </Button>
              </div>
            </form>
          </div>

          <div className="space-y-5">
            <p className="text-base">Ainda não tem uma conta?</p>
            <div className="w-full">
              <Button className="action-md h-14 w-full" variant={'outline'}>
                <Link
                  className="flex w-full items-center justify-between"
                  to="/sign-up"
                >
                  Cadastrar
                  <HugeiconsIcon
                    className="size-6"
                    color="currentColor"
                    icon={ArrowRight02FreeIcons}
                  />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
