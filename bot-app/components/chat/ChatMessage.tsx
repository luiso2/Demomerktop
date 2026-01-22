'use client'

type Message = {
  id: string
  type: 'bot' | 'user'
  content: string
  widget?: any
}

export function ChatMessage({ message }: { message: Message }) {
  const isBot = message.type === 'bot'

  if (!message.content) return null

  return (
    <div className={`flex gap-3 ${isBot ? '' : 'flex-row-reverse'}`}>
      {isBot ? (
        <img
          src="/logo.png"
          alt="Merktop"
          className="flex-shrink-0 w-8 h-8 rounded-full"
        />
      ) : (
        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-gray-600 to-gray-800">
          <span className="text-white text-sm font-medium">U</span>
        </div>
      )}

      <div className={`max-w-[80%] px-4 py-3 rounded-2xl ${
        isBot
          ? 'bg-white/80 backdrop-blur-sm shadow-sm border border-gray-100 text-gray-800'
          : 'bg-emerald-600 text-white'
      }`}>
        <p className="text-sm leading-relaxed">{message.content}</p>
      </div>
    </div>
  )
}
