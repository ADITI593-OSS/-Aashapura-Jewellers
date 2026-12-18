import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { useCurrency } from '../context/CurrencyContext';
import {
  MessageSquare,
  Sparkles,
  X,
  Send,
  Bot,
  User,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Minimize2,
} from 'lucide-react';

export default function AIChatDrawer() {
  const { formatPrice } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Namaste! I am your **Aashapura AI Jewellery Concierge**.\n\nI can help you check **today's gold rates**, explain our transparent price calculations, recommend ornaments within your budget, or find the perfect gift!",
      suggested_products: [],
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (messageToSend) => {
    const text = messageToSend || inputText;
    if (!text.trim() || loading) return;

    // Append user message
    const userMsg = {
      sender: 'user',
      text: text.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const res = await api.post('/ai/chat/', { message: text.trim() });
      const botMsg = {
        sender: 'bot',
        text: res.data.reply,
        suggested_products: res.data.suggested_products || [],
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: "I apologize, but I am momentarily experiencing connectivity issues with the Aashapura Vault. Please try asking again in a moment.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    "Today's Gold Rates",
    "How is price calculated?",
    "22K vs 24K difference?",
    "Suggest wedding jewellery under ₹1 Lakh",
    "Explain BIS Hallmark",
  ];

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 bg-[#0B1120] text-white rounded-full shadow-2xl border-2 border-[#D4AF37] hover:scale-105 transition-all duration-300 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#AA771C] flex items-center justify-center text-stone-900 shadow-md">
            <Sparkles className="w-4 h-4 text-white animate-spin-slow" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-xs font-bold text-white leading-tight">AI Jewellery Assistant</p>
            <p className="text-[10px] text-[#D4AF37]">Live Rates & Recommendations</p>
          </div>
        </button>
      )}

      {/* Expanded Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[95vw] sm:w-[420px] h-[580px] max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-stone-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
          {/* Header */}
          <div className="bg-[#0B1120] p-4 text-white flex items-center justify-between border-b border-[#D4AF37]/30">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#996515] p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#0B1120] rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
              <div>
                <h4 className="font-serif-luxury font-bold text-sm text-white">
                  Aashapura AI Concierge
                </h4>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                  <span>Online • Live Rates Connected</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50/70 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-full bg-[#0B1120] text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 shadow-xs whitespace-pre-line leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-stone-900 text-white rounded-tr-none'
                      : 'bg-white text-stone-800 border border-stone-200/90 rounded-tl-none'
                  }`}
                >
                  <p>{m.text}</p>

                  {/* Embedded Recommended Products */}
                  {m.suggested_products && m.suggested_products.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-stone-100 space-y-2">
                      <p className="text-[11px] font-bold text-[#996515] uppercase tracking-wider">
                        Tailored Recommendations:
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        {m.suggested_products.map((sp) => (
                          <Link
                            key={sp.id}
                            to={`/products/${sp.id}`}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-2.5 p-2 bg-stone-50 rounded-xl hover:bg-[#FAF5E6] border border-stone-200 transition-colors group"
                          >
                            <img
                              src={sp.primary_image}
                              alt={sp.name}
                              className="w-10 h-10 object-cover rounded-lg shrink-0 border border-stone-200"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-stone-900 truncate group-hover:text-[#996515]">
                                {sp.name}
                              </p>
                              <p className="text-[11px] text-stone-600">
                                {sp.gold_purity} • {formatPrice(sp.current_price)}
                              </p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#996515] shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2.5 items-center">
                <div className="w-7 h-7 rounded-full bg-[#0B1120] text-[#D4AF37] flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                </div>
                <div className="bg-white border border-stone-200 p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5 text-stone-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Chips */}
          <div className="px-3 py-2 bg-stone-100/90 border-t border-stone-200 overflow-x-auto flex gap-1.5 no-scrollbar shrink-0">
            {quickPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSend(p)}
                className="whitespace-nowrap px-2.5 py-1 bg-white hover:bg-[#FAF5E6] hover:text-[#996515] hover:border-[#D4AF37] border border-stone-200 rounded-full text-[11px] font-medium text-stone-700 transition-colors shadow-2xs shrink-0 cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-stone-200 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about purity, price calculation, gifts..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 px-3.5 py-2 bg-stone-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:bg-white transition-all"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || loading}
              className="p-2.5 rounded-xl bg-stone-900 hover:bg-[#996515] text-white disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
