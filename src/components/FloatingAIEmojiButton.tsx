import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, AlertCircle, Play, FileCode, HelpCircle } from "lucide-react";

export function FloatingAIEmojiButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [chatLog, setChatLog] = useState<{ role: string; text: string }[]>([
    { role: "assistant", text: "Hey! I'm ETech’s mini-assistant. How can we optimize your code today?" }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatLog, loading]);

  const handleSend = async () => {
    if (!query.trim()) return;
    const currentQuery = query;
    setQuery("");
    setChatLog(prev => [...prev, { role: "user", text: currentQuery }]);
    setLoading(true);

    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: currentQuery })
      });
      const data = await resp.json();
      if (data.success) {
        setChatLog(prev => [...prev, { role: "assistant", text: data.response }]);
      } else {
        setChatLog(prev => [...prev, { role: "assistant", text: "Error syncing logical answers: Check settings credentials." }]);
      }
    } catch (e) {
      console.error(e);
      setChatLog(prev => [...prev, { role: "assistant", text: "Connection error: ETech service offline." }]);
    } finally {
      setLoading(false);
    }
  };

  const loadQuickContext = (prompt: string) => {
    setQuery(prompt);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="floating-assistant-badge">
      {isOpen ? (
        <div className="w-80 sm:w-96 rounded-2xl border border-slate-800 bg-slate-950 shadow-[0_10px_40px_rgba(0,0,0,0.8)] flex flex-col h-[52vh] overflow-hidden animate-fadeIn">
          {/* Popover Header content */}
          <div className="p-3.5 border-b border-slate-900 bg-slate-900/40 flex justify-between items-center">
            <div className="flex items-center gap-1 text-xs font-bold text-white uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> ETech Mini Pilot
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Prompt Logs scrolling body */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 font-sans">
            {chatLog.map((log, idx) => (
              <div 
                key={idx}
                className={`flex ${log.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`p-2.5 rounded-xl text-xs max-w-[85%] leading-relaxed ${
                  log.role === 'user' 
                    ? "bg-purple-900/30 text-purple-100 border border-purple-500/20" 
                    : "bg-slate-900 text-slate-200 border border-slate-800"
                }`}>
                  {log.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="p-2.5 bg-slate-900 rounded-xl text-xs text-slate-500 animate-pulse">
                  Computing quantum logic matrices...
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>

          {/* Quick Triggers section */}
          <div className="p-2 border-t border-slate-900/60 bg-slate-900/10 flex gap-2 overflow-x-auto">
            <button
              onClick={() => loadQuickContext("Explain this code error: IndexError: list index out of range")}
              className="px-2 py-1 rounded border border-slate-800 bg-slate-950 text-[10px] text-slate-400 hover:text-white transition font-mono hover:border-slate-700 cursor-pointer flex-shrink-0"
            >
              Doubt Solver
            </button>
            <button
              onClick={() => loadQuickContext("Brief concept: self attention mechanics")}
              className="px-2 py-1 rounded border border-slate-800 bg-slate-950 text-[10px] text-slate-400 hover:text-white transition font-mono hover:border-slate-700 cursor-pointer flex-shrink-0"
            >
              Micro Concept
            </button>
            <button
              onClick={() => loadQuickContext("Generate a dynamic Python list comprehension project idea")}
              className="px-2 py-1 rounded border border-slate-800 bg-slate-950 text-[10px] text-slate-400 hover:text-white transition font-mono hover:border-slate-700 cursor-pointer flex-shrink-0"
            >
              Ideas Generator
            </button>
          </div>

          {/* Popover Footer submit area */}
          <div className="p-3 border-t border-slate-900 bg-slate-950 flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
              className="flex-1 text-xs p-2 rounded border border-slate-800 bg-slate-900 text-slate-200 outline-none focus:border-cyan-500/50 placeholder-slate-500"
              placeholder="Query mini core..."
            />

            <button
              onClick={handleSend}
              disabled={!query.trim()}
              className="p-2 rounded bg-cyan-900/30 border border-cyan-500/50 text-cyan-400 hover:text-white transition disabled:opacity-40 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] flex items-center justify-center text-white text-xl cursor-pointer hover:scale-110 active:scale-95 transition-all outline-none"
          title="Open ETech Mini Copilot"
        >
          🤖
        </button>
      )}
    </div>
  );
}
