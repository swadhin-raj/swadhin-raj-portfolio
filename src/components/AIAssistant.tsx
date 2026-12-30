import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Bot,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { portfolioData } from '../data/portfolio';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const STARTER_PROMPTS = [
  'Who is Swadhin Raj?',
  'What skills does he have?',
  'Tell me about his experience',
  'Summarize his projects',
] as const;

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: portfolioData.assistant.welcomeMessage,
    },
  ]);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, loading, isOpen]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setErrorMsg(null);
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const historyPayload = nextMessages
        .filter((msg) => msg.id !== 'welcome')
        .slice(0, -1)
        .map((msg) => ({ role: msg.role, text: msg.text }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        reply?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.reply) {
        setErrorMsg(
          data?.error ||
            "Raj's AI Assistant could not complete this request. Check GEMINI_API_KEY configuration on the server.",
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply as string,
        },
      ]);
    } catch {
      setErrorMsg('Network error contacting /api/chat. Please ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendQuestion(input);
  };

  const resetChat = () => {
    setErrorMsg(null);
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: portfolioData.assistant.welcomeMessage,
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen ? (
          <motion.section
            key="ai-assistant-panel"
            aria-label={portfolioData.assistant.name}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="mb-3 flex h-[500px] max-h-[78vh] w-[min(92vw,390px)] flex-col overflow-hidden rounded-2xl border border-[#8B5CF6]/45 bg-[#11131A] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#08090D]/90 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 text-[#38BDF8]">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">
                    {portfolioData.assistant.name}
                  </h2>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#A1A1AA]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>{portfolioData.assistant.modelId} • Portfolio-grounded</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Clear session chat"
                  aria-label="Clear session chat"
                  className="rounded-lg p-1.5 text-[#A1A1AA] transition hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI Assistant"
                  className="rounded-lg p-1.5 text-[#A1A1AA] transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Thread */}
            <div
              ref={scrollContainerRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-xs sm:text-sm"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white'
                        : 'border border-white/10 bg-[#08090D] text-[#E4E4E7]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Quick Starter Prompts on first view */}
              {messages.length === 1 && !loading ? (
                <div className="pt-2">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                    Suggested Questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendQuestion(prompt)}
                        className="rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1.5 text-[11px] font-medium text-[#38BDF8] transition hover:bg-[#38BDF8]/20"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {loading ? (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl border border-white/10 bg-[#08090D] px-4 py-3 text-xs text-[#A1A1AA]">
                    <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#8B5CF6]" />
                    <span>Thinking with {portfolioData.assistant.modelId}...</span>
                  </div>
                </div>
              ) : null}

              {errorMsg ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{errorMsg}</span>
                </div>
              ) : null}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#08090D]/90 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, education, projects..."
                aria-label="Message Raj's AI Assistant"
                className="flex-1 rounded-xl border border-white/12 bg-[#11131A] px-3.5 py-2.5 text-xs text-white placeholder-[#A1A1AA]/60 outline-none transition focus:border-[#8B5CF6] sm:text-sm"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message to AI Assistant"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        ) : null}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Toggle Raj's AI Assistant chat"
        className="group flex items-center gap-2.5 rounded-full border border-[#8B5CF6]/55 bg-[#11131A] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_-6px_rgba(139,92,246,0.6)] transition hover:border-[#38BDF8]"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white">
          {isOpen ? <X className="h-4 w-4" /> : <MessageSquare className="h-4 w-4" />}
        </span>
        <span className="hidden sm:inline">{portfolioData.assistant.name}</span>
      </motion.button>
    </div>
  );
}
