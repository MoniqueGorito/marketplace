import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'

interface IconProps {
  name: IconSvgElement
  color?: string
  size?: number
  className?: string
}

const Icon = ({ name, color, size, className }: IconProps) => {
  return (
    <HugeiconsIcon
      className={className}
      color={color}
      icon={name}
      size={size}
    />
  )
}

export default Icon
