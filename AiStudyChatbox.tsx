import { Bot, RotateCcw, Send, Sparkles } from 'lucide-react';
import { useRef, useState } from 'react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isError?: boolean;
}

const STARTER_PROMPTS = [
  'What is 1 board lot on Bursa?',
  'Why do RM150 trades lose ~6%?',
  'Limit Order vs. Market Order?',
  'How does NSRC 997 protect us?',
];

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hi! I am TRADORA’s AI Study Assistant. Ask me anything about Bursa Malaysia stocks, ETFs, REITs, 100-unit board lots, fee calculations, e-KYC, or scam protection.',
};

export function AiStudyChatbox() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_ASSISTANT_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    window.requestAnimationFrame(() => {
      const container = messagesContainerRef.current;
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    });
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForApi = messages
      .filter((m) => !m.isError && m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    scrollToBottom();

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyForApi,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            text:
              data.error ||
              'The AI Study Assistant could not reply right now. Please try again in a moment.',
            isError: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            text: data.reply!,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: 'Network error while contacting the AI Study Assistant. Please check your connection and try again.',
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
      scrollToBottom();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleResetChat = () => {
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
    setInput('');
  };

  return (
    <section
      id="ai-study-chatbox"
      aria-label="TRADORA AI Study Assistant"
      className="relative z-10 border-t border-[#9312ff]/25 py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="tradora-glass overflow-hidden rounded-2xl shadow-[0_18px_50px_-18px_rgba(147,18,255,0.4)]">
          {/* Header */}
          <div className="flex flex-col justify-between gap-3 border-b border-[#9312ff]/25 bg-[rgba(10,8,20,0.86)] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#9312ff]/45 bg-[#9312ff]/20 text-[#dfb8ff]">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold tracking-tight text-white sm:text-lg">
                    TRADORA AI Study Assistant
                  </h2>
                  <Sparkles className="h-4 w-4 text-[#c485ff]" aria-hidden="true" />
                </div>
                <p className="text-xs font-normal leading-relaxed text-[#d8d4e2]">
                  Ask beginner questions on Bursa Malaysia, board lots, fees, or risk safety (educational use only).
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetChat}
              className="tradora-glass-subtle inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 self-start rounded-lg px-3.5 py-2 text-xs font-medium text-[#d8d4e2] transition-colors hover:border-[#9312ff] hover:text-white sm:self-auto"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>New Chat</span>
            </button>
          </div>

          {/* Starter question buttons */}
          <div className="flex flex-wrap gap-2 border-b border-[#9312ff]/20 bg-[rgba(10,8,20,0.65)] px-5 py-3 sm:px-6">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isLoading}
                onClick={() => void sendMessage(prompt)}
                className="min-h-9 rounded-lg border border-[#9312ff]/35 bg-[rgba(20,14,38,0.85)] px-3 py-1.5 text-left text-xs font-medium text-[#e2c2ff] transition-colors hover:border-[#c485ff] hover:bg-[#9312ff]/25 hover:text-white disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Conversation thread */}
          <div
            ref={messagesContainerRef}
            className="max-h-72 space-y-3 overflow-y-auto px-5 py-4 sm:px-6"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed sm:max-w-[78%] ${
                      isUser
                        ? 'border border-[#a020ff]/55 bg-[#9312ff]/30 font-medium text-white'
                        : msg.isError
                          ? 'border border-rose-400/45 bg-rose-500/15 text-rose-100'
                          : 'tradora-glass-subtle text-[#e7e3f0]'
                    }`}
                  >
                    <p className="mb-1 text-[11px] font-semibold tracking-wide text-[#c485ff]">
                      {isUser ? 'You' : 'TRADORA AI Study Helper'}
                    </p>
                    <p className="whitespace-pre-line font-normal">{msg.text}</p>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="tradora-glass-subtle rounded-xl px-4 py-3 text-sm text-[#e2c2ff]">
                  <p className="text-[11px] font-semibold tracking-wide text-[#c485ff]">
                    TRADORA AI Study Helper
                  </p>
                  <p className="mt-1">Thinking through your question...</p>
                </div>
              </div>
            )}
          </div>

          {/* Input form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2.5 border-t border-[#9312ff]/25 bg-[rgba(10,8,20,0.84)] px-5 py-4 sm:flex-row sm:items-center sm:px-6"
          >
            <label htmlFor="tradora-ai-chat-input" className="sr-only">
              Ask TRADORA AI Study Assistant a question
            </label>
            <input
              id="tradora-ai-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about board lots, brokerage fees, ETFs, or scam safety..."
              maxLength={1500}
              disabled={isLoading}
              className="tradora-glass-subtle min-h-11 flex-1 rounded-xl px-4 text-sm text-white placeholder:text-[#b9b2ca] focus:border-[#c485ff] focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="tradora-btn-primary inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>{isLoading ? 'Sending...' : 'Ask Assistant'}</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
