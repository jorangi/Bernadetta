export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
}

interface ChatOutputProps {
  messages: ChatMessage[]
}

/** 대화 메시지 목록 출력 컴포넌트 */
export function ChatOutput({ messages }: ChatOutputProps) {
  if (messages.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center p-6 text-sm text-berna-500/70 dark:text-berna-300/60">
        대화를 시작해 보세요.
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-3 overflow-y-auto p-4">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`max-w-[75%] whitespace-pre-wrap rounded-xl px-4 py-2 text-sm ${
              msg.role === 'user'
                ? 'bg-berna-600 text-white dark:bg-berna-500'
                : 'border border-berna-200/70 bg-berna-100 text-berna-900 dark:border-berna-800 dark:bg-berna-900 dark:text-berna-100'
            }`}
          >
            {msg.content}
          </div>
        </div>
      ))}
    </div>
  )
}
