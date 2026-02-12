import * as Slot from '@radix-ui/react-slot'

import './Button.css'
import type { ComponentPropsWithoutRef } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
    variant?: ButtonVariant
    size?: ButtonSize
    asChild?: boolean
    children: React.ReactNode
}

const variantClass: Record<ButtonVariant, string> = {
    primary: 'btn--primary',
    secondary: 'btn--secondary',
    outline: 'btn--outline',
    ghost: 'btn--ghost'
}

const sizeClass: Record<ButtonSize, string> = {
    sm: 'btn--sm',
    md: 'btn--md',
    lg: 'btn--lg'
}

export function Button({
    variant = 'primary',
    size = 'md',
    asChild = false,
    className = '',
    children,
    ...props
}: ButtonProps) {
    const Comp = asChild ? Slot.Root : 'button'
    const classNames = ['btn', variantClass[variant], sizeClass[size], className].filter(Boolean).join(' ')
    return (
        <Comp className={classNames} {...props}>
            {children}
        </Comp>
    )
}
