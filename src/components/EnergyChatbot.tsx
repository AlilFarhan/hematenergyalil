import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import {
  buildChatHistory,
  createSessionId,
  INITIAL_ASSISTANT_MESSAGE,
  QUICK_CHAT_PROMPTS,
  validateChatMessage,
  type ChatMessage,
} from '../utils/chatHelpers';

function renderFormattedMessage(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function EnergyChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_ASSISTANT_MESSAGE]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    if (isLoading) return;

    const validation = validateChatMessage(rawText);
    if (!validation.valid) {
      setErrorMessage(validation.error ?? 'Pesan tidak valid.');
      return;
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: validation.trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInputText('');
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          message: validation.trimmed,
          chatInput: validation.trimmed,
          history: buildChatHistory(nextMessages),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || 'Maaf, asisten sedang tidak dapat merespons. Silakan coba lagi.'
        );
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Gagal terhubung ke layanan chatbot. Silakan coba lagi.';
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage(inputText);
  };

  const handleReset = () => {
    setSessionId(createSessionId());
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
    setErrorMessage(null);
    setInputText('');
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="Chatbot Asisten Hemat Energy dan Green Tech Alil"
          className="mb-3 flex h-[min(560px,calc(100vh-7rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-[#065F46] px-4 py-3.5 text-white">
            <div className="min-w-0">
              <h2 className="truncate text-sm font-bold tracking-tight text-white">
                Asisten Energi Alil
              </h2>
              <p className="truncate text-xs text-emerald-100/90">
                Tanya tips hemat listrik &amp; green tech
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Mulai ulang percakapan"
                title="Mulai ulang percakapan"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-emerald-100 transition-colors hover:bg-emerald-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup chatbot"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-emerald-100 transition-colors hover:bg-emerald-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Message List */}
          <div
            role="log"
            aria-live="polite"
            data-testid="chatbot-messages"
            className="flex-1 space-y-3 overflow-y-auto bg-[#F4F7F5] px-4 py-4"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      isUser
                        ? 'rounded-br-sm bg-[#065F46] text-white'
                        : 'rounded-bl-sm border border-slate-200/80 bg-white text-slate-800'
                    }`}
                  >
                    {renderFormattedMessage(msg.text)}
                  </div>
                </div>
              );
            })}

            {/* Starter Quick Prompts when only welcome message exists */}
            {messages.length === 1 && !isLoading && (
              <div className="space-y-2 pt-1">
                <p className="text-xs font-medium text-slate-500">Pertanyaan cepat:</p>
                <div className="flex flex-col gap-1.5">
                  {QUICK_CHAT_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 transition-colors hover:border-[#065F46] hover:text-[#065F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start" data-testid="chatbot-loading">
                <div className="rounded-2xl rounded-bl-sm border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-500">
                  Menyiapkan jawaban...
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                data-testid="chatbot-error"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
              >
                <p>{errorMessage}</p>
                {messages[messages.length - 1]?.role === 'user' && (
                  <button
                    type="button"
                    onClick={() => {
                      const lastUserText = messages[messages.length - 1]?.text;
                      if (!lastUserText) return;
                      setMessages((prev) => prev.slice(0, -1));
                      void sendMessage(lastUserText);
                    }}
                    className="mt-2 inline-flex items-center rounded-md bg-red-800 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-red-900"
                  >
                    Coba Lagi
                  </button>
                )}
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <label htmlFor="chatbot-input" className="sr-only">
              Tulis pertanyaan seputar hemat energi
            </label>
            <input
              ref={inputRef}
              id="chatbot-input"
              type="text"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="Tulis pertanyaan hemat energi..."
              disabled={isLoading}
              className="min-h-[42px] flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/20 disabled:bg-slate-50"
            />
            <button
              type="submit"
              disabled={isLoading}
              aria-label="Kirim pesan"
              className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg bg-[#065F46] text-white transition-colors hover:bg-[#047857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Tutup Asisten Energi' : 'Buka Chatbot Asisten Energi'}
        className="ml-auto flex min-h-[48px] items-center gap-2 rounded-full bg-[#065F46] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-[#047857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
      >
        {isOpen ? (
          <>
            <X className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Tutup Chat</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-5 w-5 shrink-0 text-[#BEF264]" aria-hidden="true" />
            <span className="whitespace-nowrap">Tanya Asisten Energi</span>
          </>
        )}
      </button>
    </div>
  );
}
