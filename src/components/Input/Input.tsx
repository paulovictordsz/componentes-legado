import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  width?: string
}

export function Input({ width, style, className = '', ...props }: InputProps) {
  return (
    <input
      {...props}
      style={{ width, ...style }}
      className={[
        'border border-gray-400 px-1.5 py-0.5 text-sm bg-white text-gray-800',
        'focus:outline-none focus:border-orange-400',
        'disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed',
        className,
      ].join(' ')}
    />
  )
}
