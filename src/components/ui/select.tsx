import {
  AlertCircleFreeIcons,
  ArrowDown01FreeIcons,
  ArrowUp01FreeIcons,
  Cancel01FreeIcons,
  Tick02FreeIcons,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import Icon from './icon'

interface SelectProps {
  label?: string
  icon?: IconSvgElement
  options: { value: string; label: string }[]
  error?: string
  onChange?: (value: string | null) => void
  value?: string | null
}

export const Select = ({
  label,
  icon,
  options,
  error,
  onChange,
  value = null,
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState<string | null>(value)
  const containerRef = useRef<HTMLDivElement>(null)

  // Sincroniza valor externo
  useEffect(() => {
    setSelected(value)
  }, [value])

  // Fecha menu ao clicar fora
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const labelSelected = options.find(
    (option) => option.value === selected
  )?.label
  const buttonId = `select-button-${label?.toLowerCase().replace(/\s+/g, '-') || 'custom'}`

  return (
    <div className="relative w-full font-body" ref={containerRef}>
      {label && (
        <label
          className="label-md mb-1 block cursor-pointer text-grayscale-200 uppercase focus-within:text-orange-base"
          htmlFor={buttonId}
        >
          {label}
        </label>
      )}

      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-labelledby={`${buttonId}-label`}
        className={cn(
          'flex w-full cursor-pointer items-center gap-2 border-b px-[2px] py-[14px] transition-colors',
          { 'border-b-orange-base': isOpen }
        )}
        id={buttonId}
        onClick={() => setIsOpen(!isOpen)}
        type="button"
      >
        {icon && (
          <Icon
            className={cn('h-6 w-6', { 'text-orange-base': isOpen })}
            name={icon}
          />
        )}

        <span
          className={cn(
            'body-md w-full text-left font-normal normal-case',
            selected ? 'text-grayscale-400' : 'text-grayscale-200'
          )}
          id={`${buttonId}-label`}
        >
          {labelSelected || 'Selecione'}
        </span>

        {selected && (
          // biome-ignore lint/a11y/useSemanticElements: necessário para custom dropdown acessível
          <span
            aria-label="Limpar seleção"
            className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-shape p-0.5 transition-all hover:brightness-90 hover:filter"
            onClick={(e) => {
              e.stopPropagation()
              setSelected('')
              setIsOpen(false)
              onChange?.(null)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setSelected('')
                setIsOpen(false)
                onChange?.(null)
              }
            }}
            role="button"
            tabIndex={0}
          >
            <HugeiconsIcon
              className="size-4 cursor-pointer rounded-full text-grayscale-300"
              color="currentColor"
              icon={Cancel01FreeIcons}
            />
          </span>
        )}

        {isOpen ? (
          <HugeiconsIcon
            className="size-6"
            color="currentColor"
            icon={ArrowUp01FreeIcons}
          />
        ) : (
          <HugeiconsIcon
            className="size-6"
            color="currentColor"
            icon={ArrowDown01FreeIcons}
          />
        )}
      </button>

      {isOpen && (
        // biome-ignore lint/a11y/useSemanticElements: necessário para custom dropdown acessível
        <div
          aria-labelledby={buttonId}
          className="absolute z-10 mt-2 max-h-[200px] w-full overflow-auto rounded-md bg-white py-1 font-poppins text-body-sm drop-shadow-md"
          role="listbox"
          tabIndex={-1}
        >
          {options.map((option) => {
            const isSelected = selected === option.value
            return (
              // biome-ignore lint/a11y/useSemanticElements: necessário para dropdown customizado com acessibilidade
              <button
                aria-selected={isSelected}
                className={cn(
                  'flex h-12 w-full cursor-pointer items-center px-4 py-2 text-left font-normal normal-case hover:bg-orange-base/5',
                  isSelected && 'text-orange-base'
                )}
                key={option.value}
                onClick={() => {
                  setSelected(option.value)
                  setIsOpen(false)
                  onChange?.(option.value)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelected(option.value)
                    setIsOpen(false)
                    onChange?.(option.value)
                  }
                  if (e.key === 'Escape') {
                    e.preventDefault()
                    setIsOpen(false)
                  }
                }}
                role="option"
                tabIndex={0}
                type="button"
              >
                {option.label}
                {isSelected && (
                  <Icon className="ml-auto h-5 w-5" name={Tick02FreeIcons} />
                )}
              </button>
            )
          })}
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1 py-2 text-semantic-danger">
          <HugeiconsIcon
            className="size-4"
            color="currentColor"
            icon={AlertCircleFreeIcons}
          />
          <span className="body-xs pt-0.5 text-semantic-danger normal-case">
            {error}
          </span>
        </div>
      )}
    </div>
  )
}
