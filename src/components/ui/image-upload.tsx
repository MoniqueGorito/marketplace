import {
  AlertCircleFreeIcons,
  ImageUploadFreeIcons,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useEffect, useRef, useState } from 'react'
import { z } from 'zod'
import { cn } from '@/lib/utils'

interface ImageUploadProps {
  onFileSelect: (file: File | null) => void
  error?: string
  label?: string
  className?: string
  defaultValue?: string | null
}

const imageValidationSchema = z.object({
  image: z
    .instanceof(File)
    .refine(
      (file) => file.size <= 2 * 1024 * 1024,
      'A imagem deve ter no máximo 2MB.'
    )
    .refine(
      (file) => file.type.startsWith('image/'),
      'Apenas imagens são permitidas.'
    ),
})

export function ImageUpload({
  onFileSelect,
  label,
  defaultValue = null,
  className,
  error,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(defaultValue)
  const [validationError, setValidationError] = useState<string | null>(null)

  useEffect(() => {
    if (defaultValue) {
      setPreview(defaultValue)
    }
  }, [defaultValue])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (file) {
      const result = imageValidationSchema.safeParse({ image: file })

      if (result.success) {
        setPreview(URL.createObjectURL(file))
        setValidationError(null)
        onFileSelect(file)
      } else {
        setValidationError(result?.error?.format().image?._errors[0] || null)
        setPreview(null)
        onFileSelect(null)
      }
    }
  }

  return (
    <div>
      <button
        className={cn(
          'flex h-[120px] w-[120px] cursor-pointer flex-col items-center justify-center rounded-xl bg-shape',
          className
        )}
        onClick={() => inputRef?.current?.click()}
        type="button"
      >
        <input
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
          ref={inputRef}
          type="file"
        />
        {preview && (
          <div className="relative h-full w-full rounded-xl">
            <img
              alt="preview"
              className="absolute h-full w-full rounded-xl object-cover"
              src={preview}
            />
            <div className="group absolute z-10 flex h-full w-full flex-col items-center justify-center gap-4 rounded-xl transition-colors hover:bg-black/60">
              <HugeiconsIcon
                className="hidden h-8 w-8 text-white group-hover:block"
                icon={ImageUploadFreeIcons}
              />
              {label && (
                <span className="body-sm hidden text-center font-body text-white group-hover:block">
                  {label}
                </span>
              )}
            </div>
          </div>
        )}
        {!preview && (
          <div className="flex flex-col items-center justify-center gap-4">
            {label ? (
              <HugeiconsIcon
                className="h-10 w-10 text-orange-base"
                icon={ImageUploadFreeIcons}
              />
            ) : (
              <HugeiconsIcon
                className="h-8 w-8 text-orange-base"
                icon={ImageUploadFreeIcons}
              />
            )}
            {label && (
              <span className="body-sm w-40 text-center font-body text-grayscale-300">
                {label}
              </span>
            )}
          </div>
        )}
      </button>
      {(validationError || error) && (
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
