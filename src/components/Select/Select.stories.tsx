import type { Meta, StoryObj } from '@storybook/react-vite'

import { Select } from './Select'

const fruitOptions = [
    { value: 'apple', label: '사과' },
    { value: 'banana', label: '바나나' },
    { value: 'orange', label: '오렌지' },
    { value: 'grape', label: '포도' }
]

const meta = {
    title: 'Components/Select',
    component: Select,
    parameters: {
        layout: 'centered'
    },
    tags: ['autodocs'],
    argTypes: {
        value: { control: 'text' },
        placeholder: { control: 'text' },
        disabled: { control: 'boolean' }
    }
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {
        placeholder: '과일을 선택하세요',
        options: fruitOptions
    }
}

export const WithValue: Story = {
    args: {
        value: 'banana',
        placeholder: '과일을 선택하세요',
        options: fruitOptions
    }
}

export const WithDisabledOption: Story = {
    args: {
        placeholder: '선택하세요',
        options: [
            { value: 'a', label: '옵션 A' },
            { value: 'b', label: '옵션 B (비활성)', disabled: true },
            { value: 'c', label: '옵션 C' }
        ]
    }
}

export const Disabled: Story = {
    args: {
        disabled: true,
        placeholder: '비활성화됨',
        options: fruitOptions
    }
}
