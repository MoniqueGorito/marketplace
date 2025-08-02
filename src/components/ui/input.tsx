import {
  AlertCircleFreeIcons,
  ViewFreeIcons,
  ViewOffFreeIcons,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import { forwardRef, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import Icon from './icon'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: IconSvgElement
  label?: string
  error?: string
  currency?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { label, icon, error, className, currency, type, ...props }: InputProps,
    ref
  ) => {
    const inputRef = useRef<HTMLInputElement | null>(null)
    const [showPassword, setShowPassword] = useState(false)
    const [inputValue, setInputValue] = useState('')

    const isPasswordType = type === 'password'

    const formatCurrency = (val: string) => {
      const numericValue = val.replace(/\D/g, '')
      const floatValue = Number.parseFloat(numericValue) / 100
      return Number.isNaN(floatValue)
        ? '0,00'
        : floatValue.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
          })
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value

      if (currency && inputRef.current) {
        const formattedValue = formatCurrency(newValue)
        inputRef.current.value = formattedValue
        setInputValue(formattedValue)
      } else {
        setInputValue(newValue)
      }

      props.onChange?.(e) // repassa o evento para o handler externo, se houver
    }

    return (
      <div className="w-full font-body">
        <label
          className="label-md text-grayscale-200 uppercase focus-within:text-orange-base"
          htmlFor={props.id}
        >
          {label}
          <div className="flex items-center gap-2 border-b px-[2px] py-[14px] transition-colors focus-within:border-b-grayscale-400">
            {icon && (
              <Icon
                className={cn('size-6', error && 'text-orange-dark')}
                name={icon}
              />
            )}
            {currency && <span className="body-md text-grayscale-400">R$</span>}
            <input
              className={cn(
                'body-md w-full font-normal text-grayscale-400 outline-none ring-0 transition-colors placeholder:text-grayscale-200 focus-within:caret-orange-base',
                className
              )}
              ref={(el) => {
                if (typeof ref === 'function') {
                  ref(el)
                }
                inputRef.current = el
              }}
              {...props}
              onChange={handleChange}
              type={isPasswordType && showPassword ? 'text' : type}
              value={inputValue}
            />
            {isPasswordType && inputValue && (
              <button
                aria-label={showPassword ? 'Esconder senha' : 'Mostrar senha'}
                className="text-grayscale-400 transition-colors hover:text-grayscale-300"
                onClick={() => setShowPassword((prev) => !prev)}
                tabIndex={-1}
                type="button"
              >
                {showPassword ? (
                  <HugeiconsIcon
                    className="size-[1.30rem]"
                    color="currentColor"
                    icon={ViewOffFreeIcons}
                  />
                ) : (
                  <HugeiconsIcon
                    className="size-[1.30rem]"
                    color="currentColor"
                    icon={ViewFreeIcons}
                  />
                )}
              </button>
            )}
          </div>
          {error && (
            <div className="flex items-center gap-1 py-2 text-semantic-danger">
              <HugeiconsIcon
                className="size-4"
                color="currentColor"
                icon={AlertCircleFreeIcons}
              />
              <span className="body-xs pt-1 text-semantic-danger normal-case">
                {error}
              </span>
            </div>
          )}
        </label>
      </div>
    )
  }
)
