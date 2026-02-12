import * as SelectPrimitive from '@radix-ui/react-select'
import type { ReactNode } from 'react'

import './Select.css'

export interface SelectOption {
    value: string
    label: string
    disabled?: boolean
}

export interface SelectProps {
    value?: string
    onValueChange?: (value: string) => void
    placeholder?: string
    options: SelectOption[]
    disabled?: boolean
}

export function Select({
    value,
    onValueChange,
    placeholder = '선택하세요',
    options,
    disabled = false
}: SelectProps) {
    return (
        <SelectPrimitive.Root value={value} onValueChange={onValueChange} disabled={disabled}>
            <SelectPrimitive.Trigger className="select-trigger" aria-label="선택">
                <SelectPrimitive.Value placeholder={placeholder} />
                <SelectPrimitive.Icon className="select-icon">
                    <span aria-hidden>▼</span>
                </SelectPrimitive.Icon>
            </SelectPrimitive.Trigger>
            <SelectPrimitive.Portal>
                <SelectPrimitive.Content className="select-content" position="popper" sideOffset={4}>
                    <SelectPrimitive.Viewport className="select-viewport">
                        {options.map((opt) => (
                            <SelectPrimitive.Item
                                key={opt.value}
                                value={opt.value}
                                disabled={opt.disabled}
                                className="select-item"
                            >
                                <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                                <SelectPrimitive.ItemIndicator className="select-item-indicator">
                                    ✓
                                </SelectPrimitive.ItemIndicator>
                            </SelectPrimitive.Item>
                        ))}
                    </SelectPrimitive.Viewport>
                </SelectPrimitive.Content>
            </SelectPrimitive.Portal>
        </SelectPrimitive.Root>
    )
}
