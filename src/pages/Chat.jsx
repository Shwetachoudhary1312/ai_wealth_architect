import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getMockAIResponse } from '../lib/mockAI';
import { UserBubble, BotBubble } from '../components/ChatBubble';

function getWelcome(riskProfile) {
  const profileLine = riskProfile
    ? `Based on your profile, we've set you as **${riskProfile}** — we'll use this when suggesting strategies.`
    : "Complete the onboarding quiz to get a personalised risk profile.";
  return `Welcome! I'm your AI Wealth Coach. ${profileLine}

You can ask things like:
• Mutual Fund vs FD – which is better for me?
• SIP vs lump sum investing
• Tax saving with ELSS / 80C
• How much emergency fund do I need?
• Retirement – NPS, PF, building corpus`;
}

export default function Chat() {
  const { riskProfile } = useApp();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const welcomeText = getWelcome(riskProfile);

  const displayMessages = messages.length
    ? messages
    : [{ role: 'bot', content: welcomeText }];

  const handleSend = () => {
    const text = input.trim();
    if (!text || isTyping) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setIsTyping(true);

    // Simulate network delay
    setTimeout(() => {
      const reply = getMockAIResponse(text);
      setMessages((prev) => [...prev, { role: 'bot', content: reply }]);
      setIsTyping(false);
    }, 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-slate-50">
      {/* Header – Axis Bank style */}
      <header className="flex-shrink-0 bg-burgundy text-white px-4 py-3 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-lg">💬</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">AI Wealth Coach</h1>
              <p className="text-white/80 text-xs">Ask anything about savings & investing</p>
            </div>
          </div>
          {riskProfile && (
            <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
              {riskProfile}
            </span>
          )}
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin max-w-4xl w-full mx-auto">
        {displayMessages.map((msg, i) =>
          msg.role === 'user' ? (
            <UserBubble key={i} message={msg.content} />
          ) : (
            <BotBubble key={i} message={msg.content} />
          )
        )}
        {isTyping && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-md bg-white border border-slate-200 px-4 py-3">
              <span className="text-slate-500 text-sm">Thinking...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 bg-white border-t border-slate-200 px-4 py-3">
        <div className="max-w-4xl mx-auto flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about mutual funds, FD, SIP, tax saving..."
            className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy"
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="px-5 py-3 rounded-xl bg-burgundy text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-burgundy-dark transition-colors"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
