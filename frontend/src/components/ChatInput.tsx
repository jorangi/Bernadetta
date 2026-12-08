import { useState, type KeyboardEvent, type SubmitEvent } from 'react'

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
}

/** 사용자 메시지 입력 및 전송 컴포넌트 */
export function ChatInput({ onSend, disabled = false }: ChatInputProps) {
  const [text, setText] = useState('')

  const submit = () => {
    const trimmed = text.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setText('')
  }

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    submit()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 border-t border-berna-200 p-4 dark:border-berna-800">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="메시지를 입력하세요..."
        rows={1}
        disabled={disabled}
        className="flex-1 resize-none rounded-lg border border-berna-200 bg-white px-3 py-2 text-sm text-berna-900 placeholder:text-berna-500/50 focus:border-berna-500 focus:outline-none disabled:bg-berna-100 dark:border-berna-700 dark:bg-berna-900 dark:text-berna-100 dark:placeholder:text-berna-300/50 dark:focus:border-berna-500 dark:disabled:bg-berna-800"
      />
      <button
        type="submit"
        disabled={disabled || !text.trim()}
        className="rounded-lg bg-berna-600 px-4 py-2 text-sm font-medium text-white hover:bg-berna-700 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-berna-500 dark:hover:bg-berna-600"
      >
        전송
      </button>
    </form>
  )
}
