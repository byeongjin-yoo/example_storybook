import * as Dialog from '@radix-ui/react-dialog'
import type { ReactNode } from 'react'

import './Modal.css'

export interface ModalProps {
    open?: boolean
    onOpenChange?: (open: boolean) => void
    trigger?: ReactNode
    title: string
    description?: string
    children: ReactNode
}

export function Modal({
    open,
    onOpenChange,
    trigger,
    title,
    description,
    children
}: ModalProps) {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            {trigger && (
                <Dialog.Trigger asChild>
                    {trigger}
                </Dialog.Trigger>
            )}
            <Dialog.Portal>
                <Dialog.Overlay className="modal-overlay" />
                <Dialog.Content className="modal-content" aria-describedby={description ? 'modal-desc' : undefined}>
                    <Dialog.Title className="modal-title">{title}</Dialog.Title>
                    {description && (
                        <Dialog.Description id="modal-desc" className="modal-description">
                            {description}
                        </Dialog.Description>
                    )}
                    <div className="modal-body">
                        {children}
                    </div>
                    <Dialog.Close asChild>
                        <button type="button" className="modal-close" aria-label="닫기">
                            닫기
                        </button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
