import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../Button'
import { Modal } from './Modal'

const meta = {
    title: 'Components/Modal',
    component: Modal,
    parameters: {
        layout: 'centered'
    },
    tags: ['autodocs'],
    argTypes: {
        open: { control: 'boolean' }
    }
} satisfies Meta<typeof Modal>

export default meta

type Story = StoryObj<typeof meta>

const defaultTrigger = <Button>모달 열기</Button>

export const Default: Story = {
    args: {
        trigger: defaultTrigger,
        title: '모달 제목',
        description: '모달 설명이 여기에 표시됩니다.',
        children: <p>모달 본문 내용입니다. Radix Dialog 기반입니다.</p>
    }
}

export const Controlled: Story = {
    args: {
        open: false,
        title: '제어되는 모달',
        description: 'open / onOpenChange로 제어할 수 있습니다.',
        children: <p>스토리북에서 open을 토글해 보세요.</p>
    }
}

export const LongContent: Story = {
    args: {
        trigger: defaultTrigger,
        title: '긴 내용 모달',
        description: '스크롤이 필요한 경우',
        children: (
            <div style={{ maxHeight: 200, overflow: 'auto' }}>
                <p>첫 번째 단락입니다.</p>
                <p>두 번째 단락입니다.</p>
                <p>세 번째 단락입니다.</p>
                <p>네 번째 단락입니다.</p>
                <p>다섯 번째 단락입니다.</p>
            </div>
        )
    }
}
