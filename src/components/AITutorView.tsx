import React, { useState, useRef, useEffect } from "react";
import { 
  Send, Bot, User, Mic, MicOff, Volume2, VolumeX, Sparkles, 
  RefreshCw, Clipboard, Download, MessageSquare, ChevronDown 
} from "lucide-react";
import { ChatMessage } from "../types";

interface AITutorViewProps {
  chatHistory: ChatMessage[];
  onSendMessage: (msg: string) => Promise<void>;
  onClearHistory: () => void;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
}

export function AITutorView({ 
  chatHistory, 
  onSendMessage, 
  onClearHistory, 
  voiceEnabled, 
  onToggleVoice 
}: AITutorViewProps) {
  const [inputText, setInputText] = useState("");
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, loading]);

  // Speech-To-Text Recognition initializer
  const startSpeechRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not fully supported in this browser. Please try Chrome/Edge.");
      return;
    }

    if (isRecognizing) {
      recognitionRef.current?.stop();
      setIsRecognizing(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsRecognizing(true);
    };

    recognition.onresult = (e: any) => {
      const trans = e.results[0][0].transcript;
      if (trans) {
        setInputText(prev => (prev ? prev + " " + trans : trans));
      }
    };

    recognition.onerror = (e: any) => {
      console.error("Speech Error:", e);
      setIsRecognizing(false);
    };

    recognition.onend = () => {
      setIsRecognizing(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;
    const originalText = inputText;
    setInputText("");
    setLoading(true);
    try {
      await onSendMessage(originalText);
    } catch (e) {
      console.error("Chat send failed:", e);
    } finally {
      setLoading(false);
    }
  };

  // Speaks aloud using Synthesis
  const speakText = (text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel(); // cancel any active readout
    const cleanedText = text.replace(/```[\s\S]*?```/g, "[Code snippet omitted from speech]"); // skip code blocks
    const utterance = new SpeechSynthesisUtterance(cleanedText);
    utterance.rate = 1.0;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
  };

  const copyToClipboard = (txt: string) => {
    navigator.clipboard.writeText(txt);
  };

  // Download Notes Markdown format
  const downloadNotes = () => {
    const markdownContent = chatHistory
      .map(msg => `### ${msg.role === 'user' ? 'User' : 'ETech AI'}\n\n${msg.text}\n`)
      .join("\n---\n\n");
    const blob = new Blob([markdownContent], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ETech-Learner-Notes.md";
    link.click();
  };

  const quickPrompts = [
    "Explain standard recursion with an absolute beginner Python example.",
    "Draft a roadmap to learn Neural Network Mathematics.",
    "Give me an interview guide for understanding Pointers in C++.",
    "List the components needed to design an autonomous ESP32 robot."
  ];

  return (
    <div className="flex flex-col h-[74vh] border border-slate-800 rounded-2xl bg-slate-950/40 relative overflow-hidden" id="tutor-chat-wrapper">
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between p-4 border-b border-slate-900 bg-slate-950/60 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-700/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400">
            <Bot className="w-4.5 h-4.5 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1">
              ETech Cognitive Tutor <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
            </div>
            <p className="text-[10px] text-slate-400 font-mono">Model: Gemini 3.5-Flash Active</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleVoice}
            className={`p-2 rounded border transition cursor-pointer text-xs flex items-center gap-1 ${
              voiceEnabled 
                ? "bg-cyan-950/40 border-cyan-400/50 text-cyan-400" 
                : "border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-300"
            }`}
            title="Auto speech readout on text arrival"
          >
            {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline text-[10px] font-mono">Auto Speak</span>
          </button>

          <button
            type="button"
            disabled={chatHistory.length === 0}
            onClick={downloadNotes}
            className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition cursor-pointer disabled:opacity-40"
            title="Download full Chat Notes"
          >
            <Download className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            disabled={chatHistory.length === 0}
            onClick={onClearHistory}
            className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-red-400 transition cursor-pointer text-[10px] font-mono disabled:opacity-40"
          >
            Clear Hub
          </button>
        </div>
      </div>

      {/* Center Dialogue stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" id="chat-messages-container">
        {chatHistory.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
            <div className="p-4 rounded-full bg-cyan-950/40 border border-cyan-400/35 text-cyan-400 animate-bounce">
              <Bot className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Initialize ETech Knowledge Base</h3>
              <p className="text-xs text-slate-400 max-w-sm mt-1 leading-relaxed">
                I am ready to guide you. Ask me to draft concepts, evaluate codes, write hardware manuals, or run micro-projects.
              </p>
            </div>

            {/* Quick Prompts cards */}
            <div className="flex flex-col gap-2 max-w-md w-full pt-2">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setInputText(p)}
                  className="p-2.5 text-left text-xs text-slate-300 hover:text-white rounded border border-slate-900 bg-slate-950/50 hover:border-slate-700 hover:bg-slate-900/40 transition cursor-pointer flex items-center gap-2 group"
                >
                  <Sparkles className="w-3 h-3 text-cyan-400 group-hover:scale-110 transition flex-shrink-0" />
                  <span className="truncate">{p}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          chatHistory.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Visual Avatar node */}
                <div className={`w-8 h-8 rounded-full border flex-shrink-0 flex items-center justify-center ${
                  isUser 
                    ? 'bg-slate-900 border-slate-700 text-slate-300' 
                    : 'bg-indigo-950/40 border-indigo-400/40 text-indigo-400'
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className="space-y-1">
                  {/* Speech bubble */}
                  <div className={`p-3 rounded-2xl border text-xs leading-relaxed whitespace-pre-wrap relative group ${
                    isUser 
                      ? 'bg-slate-900/60 border-slate-800 text-slate-200 rounded-tr-none' 
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-300 rounded-tl-none'
                  }`}>
                    {/* Readout toggle inside helper list */}
                    {!isUser && (
                      <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition duration-200 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                        <button
                          type="button"
                          onClick={() => speakText(msg.text)}
                          className="text-slate-400 hover:text-cyan-400 transition cursor-pointer"
                          title="Read out text aloud"
                        >
                          <Volume2 className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(msg.text)}
                          className="text-slate-400 hover:text-purple-400 transition cursor-pointer"
                          title="Copy response markdown"
                        >
                          <Clipboard className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                    
                    {msg.text}
                  </div>
                  <span className={`text-[9px] font-mono text-slate-500 block ${isUser ? 'text-right' : ''}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })
        )}

        {/* Loading placeholder */}
        {loading && (
          <div className="flex gap-3 max-w-[80%]" id="loading-pulse">
            <div className="w-8 h-8 rounded-full border bg-indigo-950/40 border-indigo-400/30 text-indigo-400 flex items-center justify-center">
              <RefreshCw className="w-4 h-4 animate-spin" />
            </div>
            <div className="space-y-1">
              <div className="p-3 bg-slate-950/60 border border-slate-800/50 text-slate-400 text-xs rounded-2xl rounded-tl-none flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                <span>ETech is computing mathematical attention weights...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Control Actions Panel */}
      <div className="p-4 border-t border-slate-900 bg-slate-950/80 backdrop-blur-md space-y-3">
        {/* Chat input box */}
        <div className="flex items-center gap-2">
          {/* Audio Input toggle */}
          <button
            type="button"
            onClick={startSpeechRecognition}
            className={`p-2.5 rounded-lg border transition duration-200 cursor-pointer ${
              isRecognizing 
                ? "bg-red-950/40 border-red-500/50 text-red-400 animate-pulse" 
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
            title="Convert Microphone Speech dynamically"
          >
            {isRecognizing ? <Mic className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            placeholder={isRecognizing ? "Microphone active, start speaking..." : "Query architectural patterns, debugging steps, layout definitions..."}
            className="flex-1 text-xs p-2.5 rounded-lg border border-slate-800 bg-slate-900/60 text-slate-200 placeholder-slate-500 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20"
          />

          <button
            type="button"
            onClick={handleSend}
            disabled={!inputText.trim() || loading}
            className="p-2.5 rounded-lg bg-cyan-900/30 border border-cyan-500/45 text-cyan-400 hover:bg-cyan-500/10 transition cursor-pointer disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
