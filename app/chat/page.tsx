"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Send, Sparkles, User, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatPage() {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm Fuse, your personal styling assistant. What occasion or garment are we styling today? I can help with color coordination, outfit ratings, or wardrobe combinations.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);

  const suggestionChips = [
    "What goes well with olive green pants?",
    "Suggest a dress code for a creative job interview.",
    "How do I style a trench coat for autumn?",
    "What should I wear to a semi-formal wedding?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat-stylist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to consult stylist.");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I ran into a connection glitch. Could you try sending that message again?",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#F9F9F9] flex flex-col z-50">
      {/* 1. Header */}
      <header className="h-16 bg-white border-b border-grey-border flex items-center justify-between px-4 md:px-6 flex-shrink-0 shadow-sm">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-text-secondary hover:text-charcoal p-1.5 rounded-full hover:bg-grey-light transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-blue-accent/10 flex items-center justify-center text-blue-accent border border-blue-accent/15">
                <Sparkles className="w-5 h-5 fill-current" />
              </div>
              {/* Online indicator dot */}
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-score border-2 border-white" />
            </div>
            
            <div className="flex flex-col">
              <span className="font-sans font-bold text-sm text-charcoal leading-none">Fuse</span>
              <span className="text-[10px] text-text-secondary font-semibold mt-0.5">AI Fashion Stylist</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Messages List Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8 space-y-6 max-w-4xl mx-auto w-full">
        {messages.map((msg, index) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={index}
              className={`flex items-start gap-3 w-full ${isUser ? "justify-end" : "justify-start"}`}
            >
              {/* Avatar for AI */}
              {!isUser && (
                <div className="w-8 h-8 rounded-full bg-blue-accent/10 flex items-center justify-center text-blue-accent flex-shrink-0 border border-blue-accent/10">
                  <Sparkles className="w-4 h-4 fill-current" />
                </div>
              )}

              {/* Message Bubble */}
              <div
                className={`max-w-[75%] p-4 text-sm font-sans font-medium leading-relaxed shadow-sm ${
                  isUser
                    ? "bg-blue-accent text-white rounded-[20px_20px_4px_20px]"
                    : "bg-white text-charcoal border border-grey-border rounded-[20px_20px_20px_4px]"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>

              {/* Avatar for User */}
              {isUser && (
                <div className="w-8 h-8 rounded-full bg-grey-light flex items-center justify-center text-charcoal border border-grey-border flex-shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {/* Suggestion Chips (Only show if there are no user messages yet) */}
        {messages.length === 1 && (
          <div className="flex flex-col gap-3 max-w-[640px] mx-auto pt-6">
            <span className="text-[10px] uppercase tracking-widest text-text-secondary font-bold text-center mb-1">
              Need inspiration? Try asking:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {suggestionChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(chip)}
                  className="bg-white border border-grey-border hover:border-blue-accent hover:bg-blue-accent/5 rounded-large p-4 text-left text-xs font-bold text-charcoal transition-all shadow-sm hover:shadow-md cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Typing indicator bubble */}
        {loading && (
          <div className="flex items-start gap-3 w-full justify-start animate-pulse">
            <div className="w-8 h-8 rounded-full bg-blue-accent/10 flex items-center justify-center text-blue-accent flex-shrink-0 border border-blue-accent/10">
              <Sparkles className="w-4 h-4 fill-current" />
            </div>
            <div className="bg-white text-charcoal border border-grey-border rounded-[20px_20px_20px_4px] p-4 flex gap-1 items-center shadow-sm">
              <span className="w-2 h-2 rounded-full bg-blue-accent/60 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-blue-accent/60 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-blue-accent/60 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* 3. Footer / Input Area */}
      <footer className="bg-white border-t border-grey-border p-4 md:px-8 flex-shrink-0 shadow-md">
        <div className="max-w-4xl mx-auto w-full flex items-center gap-3">
          <textarea
            rows={1}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Fuse about styling, items, or colors..."
            disabled={loading}
            className="flex-1 bg-grey-light border border-transparent rounded-inputs py-3.5 px-5 text-sm focus:bg-white focus:border-blue-accent outline-none transition-all duration-200 text-charcoal placeholder-text-muted resize-none max-h-24 font-sans font-medium"
          />
          <button
            onClick={() => handleSendMessage(inputValue)}
            disabled={loading || !inputValue.trim()}
            className="w-11 h-11 bg-blue-accent hover:bg-blue-accent/90 disabled:bg-blue-accent/40 text-white rounded-full flex items-center justify-center flex-shrink-0 shadow-sm transition-transform duration-200 active:scale-95"
          >
            {loading ? (
              <Loader2 className="w-4.5 h-4.5 animate-spin" />
            ) : (
              <Send className="w-4.5 h-4.5" />
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}
