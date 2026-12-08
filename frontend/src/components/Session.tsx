import { useState } from "react";
import { ChatInput } from "./ChatInput";
import { ChatOutput, type ChatMessage } from "./ChatOutput";

export function Session(){
      const [messages, setMessages] = useState<ChatMessage[]>([])
    
      const handleSend = (content: string) => {
        const newMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: 'user',
          content,
        }
        setMessages((prev) => [...prev, newMessage])
      }
      
    return(
    <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col">
        <ChatOutput messages={messages} />
        <ChatInput onSend={handleSend} />
    </div>
    );
}