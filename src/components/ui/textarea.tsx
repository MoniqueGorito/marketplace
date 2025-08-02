import { AlertCircleFreeIcons } from '@hugeicons/core-free-icons'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import Icon from './icon'

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  icon?: IconSvgElement
  label?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, icon, error, className, ...props }: TextareaProps, ref) => {
    return (
      <div className="w-full font-body">
        <label
          className="label-md text-grayscale-200 uppercase focus-within:text-orange-base"
          htmlFor={props.id}
        >
          {label}
          <div className="flex items-center gap-2 border-b px-[2px] py-[14px] transition-colors focus-within:border-b-grayscale-400">
            {icon && <Icon className="h-6 w-6" name={icon} />}
            <textarea
              className={cn(
                'body-md w-full font-normal text-grayscale-400 outline-none ring-0 transition-colors placeholder:text-grayscale-200 focus-within:caret-orange-base',
                className
              )}
              ref={ref}
              {...props}
            />
          </div>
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
        </label>
      </div>
    )
  }
)
