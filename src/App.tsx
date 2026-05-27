import React, { useState } from "react";
import { 
  Bot, Award, Compass, BookOpen, Terminal, Cpu, Radio, 
  Settings as SettingsIcon, MessageSquare, Shield, HelpCircle, 
  Clock, Flame, LogIn, Laptop, Code, ChevronRight
} from "lucide-react";

import { DashboardView } from "./components/DashboardView";
import { AITutorView } from "./components/AITutorView";
import { CourseViewerView } from "./components/CourseViewerView";
import { CodePlaygroundView } from "./components/CodePlaygroundView";
import { RoboticsLabView } from "./components/RoboticsLabView";
import { VoiceAssistantView } from "./components/VoiceAssistantView";
import { SavedNotesView } from "./components/SavedNotesView";
import { SettingsView } from "./components/SettingsView";
import { FloatingAIEmojiButton } from "./components/FloatingAIEmojiButton";
import { ChatMessage } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [userEmail] = useState("Satvashildabade2224@gmail.com");
  
  // Shared Code Playground state (so we can load course lesson code in)
  const [playgroundCode, setPlaygroundCode] = useState("");
  const [playgroundLanguage, setPlaygroundLanguage] = useState("python");

  // Shared Tutor Chat history
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "t-1",
      role: "assistant",
      text: "System handshake confirmed. I am ETech AI, your personal automation mentor. Let's build something world-changing today.",
      timestamp: "10:42 AM"
    }
  ]);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  // Load selected course template straight to the developer sandbox playground
  const handleLoadCodeToPlayground = (code: string, language: string) => {
    setPlaygroundCode(code);
    setPlaygroundLanguage(language);
    setActiveTab("Code Playground");
  };

  // When a dynamic roadmap is built on Dashboard, let user open details inside AI Tutor tab
  const handleLoadRoadmapToTutor = (subject: string, data: any) => {
    const roadmapBrief = `We have synthesized an advanced educational blueprint to master: ${subject}.
    
    Checkpoints synthesized:
    ${data.checkpoints?.map((cp: any, idx: number) => `${idx + 1}. ${cp.title} (${cp.duration}) - Milestone: ${cp.project}`).join("\n")}
    
    How should we tackle Level 1 first? ask me anything!`;
    const freshMessage: ChatMessage = {
      id: `m-${Date.now()}`,
      role: "assistant",
      text: roadmapBrief,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatHistory(prev => [...prev, freshMessage]);
    setActiveTab("AI Tutor");
  };

  const handleSendMessage = async (text: string) => {
    const freshUserMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistory(prev => [...prev, freshUserMessage]);

    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: text,
          chatHistory: chatHistory.slice(-6) // Send small sliding window context
        })
      });
      const data = await resp.json();
      if (data.success && data.response) {
        const freshAssistantMessage: ChatMessage = {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          text: data.response,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setChatHistory(prev => [...prev, freshAssistantMessage]);
      }
    } catch (err) {
      console.error("Tutor query node offline:", err);
    }
  };

  return (
    <div className="min-h-screen text-slate-100 font-sans relative flex flex-col bg-[#020617]" id="app-root-frame">
      {/* Background neon dynamic grids for extra luxury ed-tech styling */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none -z-10" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-cyan-500/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-indigo-500/5 rounded-full filter blur-3xl pointer-events-none" />

      {/* Primary Top Header Navigation */}
      <header className="flex items-center justify-between border-b border-white/5 bg-slate-950/50 backdrop-blur-md px-6 py-4 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-white font-extrabold text-sm shadow-[0_0_12px_rgba(6,182,212,0.4)] animate-pulse">
            E
          </div>
          <div>
            <h1 className="text-sm font-black tracking-widest text-white leading-none">ETech AI</h1>
            <span className="text-[9px] font-mono text-cyan-400">Ed-Tech Systems Node</span>
          </div>
        </div>

        {/* Global Streak indicators */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/5 px-2.5 py-1 rounded border border-white/10 text-xs text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
            <span className="font-mono text-[10px] text-slate-400 uppercase">Jarvis Mode Active</span>
          </div>

          <div className="flex items-center gap-1 text-xs">
            <Flame className="w-4.5 h-4.5 text-orange-500 animate-bounce" />
            <span className="font-bold text-white font-mono">14 Days</span>
          </div>
        </div>
      </header>

      {/* Main Core split: Left Navigation Drawer & Central Work views */}
      <div className="flex flex-1 overflow-hidden" id="core-split-layout">
        <aside className="hidden md:flex flex-col w-60 border-r border-white/10 bg-black/40 p-4 justify-between" id="left-sidebar-navigation">
          <div className="space-y-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block px-2 mb-2">Workspace Navigation</span>
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab("Dashboard")}
                  className={`w-full text-left py-2 px-3 text-xs rounded transition flex items-center gap-2 cursor-pointer ${
                    activeTab === "Dashboard" ? "bg-white/10 text-cyan-400 font-medium" : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Compass className="w-4.5 h-4.5" /> Dashboard
                </button>

                <button
                  onClick={() => setActiveTab("AI Tutor")}
                  className={`w-full text-left py-2 px-3 text-xs rounded transition flex items-center gap-2 cursor-pointer ${
                    activeTab === "AI Tutor" ? "bg-white/10 text-cyan-400 font-medium" : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Bot className="w-4.5 h-4.5" /> ETech AI Tutor
                </button>
              </nav>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block px-2 mb-2">Cognitive Curriculum</span>
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab("Course Viewer")}
                  className={`w-full text-left py-2 px-3 text-xs rounded transition flex items-center justify-between cursor-pointer ${
                    activeTab === "Course Viewer" ? "bg-white/10 text-cyan-400 font-medium" : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-2"><BookOpen className="w-4.5 h-4.5" /> Study Syllabus Modules</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>

                <button
                  onClick={() => setActiveTab("Code Playground")}
                  className={`w-full text-left py-2 px-3 text-xs rounded transition flex items-center justify-between cursor-pointer ${
                    activeTab === "Code Playground" ? "bg-white/10 text-cyan-400 font-medium" : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-2"><Terminal className="w-4.5 h-4.5" /> Dev Code Playground</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>

                <button
                  onClick={() => setActiveTab("Robotics Lab")}
                  className={`w-full text-left py-2 px-3 text-xs rounded transition flex items-center justify-between cursor-pointer ${
                    activeTab === "Robotics Lab" ? "bg-white/10 text-cyan-400 font-medium" : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-2"><Cpu className="w-4.5 h-4.5" /> Robotics & IoT Lab</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>

                <button
                  onClick={() => setActiveTab("Voice Assistant")}
                  className={`w-full text-left py-2 px-3 text-xs rounded transition flex items-center justify-between cursor-pointer ${
                    activeTab === "Voice Assistant" ? "bg-white/10 text-cyan-400 font-medium" : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-2"><Radio className="w-4.5 h-4.5" /> Jarvis Voice Hub</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              </nav>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block px-2 mb-2">Personal Binder</span>
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab("Saved Notes")}
                  className={`w-full text-left py-2 px-3 text-xs rounded transition flex items-center gap-2 cursor-pointer ${
                    activeTab === "Saved Notes" ? "bg-white/10 text-cyan-400 font-medium" : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Award className="w-4.5 h-4.5" /> Digital Note Binder
                </button>

                <button
                  onClick={() => setActiveTab("Settings")}
                  className={`w-full text-left py-2 px-3 text-xs rounded transition flex items-center gap-2 cursor-pointer ${
                    activeTab === "Settings" ? "bg-white/10 text-cyan-400 font-medium" : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <SettingsIcon className="w-4.5 h-4.5" /> VM Configuration
                </button>
              </nav>
            </div>
          </div>

          {/* Upgrade & license info block */}
          <div className="space-y-3 pt-3 border-t border-white/5">
            <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-xl p-3.5">
              <p className="text-xs text-indigo-300 font-bold mb-1">ETech Pro</p>
              <p className="text-[10px] text-slate-400 leading-tight mb-2.5">Unlock advanced robotics and GPU training nodes.</p>
              <button className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold rounded shadow-lg shadow-indigo-600/20 transition cursor-pointer">Upgrade</button>
            </div>
            
            <div className="p-1">
              <span className="block text-[8px] font-mono text-slate-600 uppercase">License Node:</span>
              <span className="block text-[10px] font-mono text-cyan-400 uppercase truncate" title={userEmail}>{userEmail}</span>
            </div>
          </div>
        </aside>

        {/* Central Dynamic Content Screen Area */}
        <main className="flex-1 p-6 overflow-y-auto" id="central-view-workspace">
          {activeTab === "Dashboard" && (
            <DashboardView 
              userEmail={userEmail} 
              onNavigate={setActiveTab} 
              onLoadRoadmapToTutor={handleLoadRoadmapToTutor}
            />
          )}

          {activeTab === "AI Tutor" && (
            <AITutorView 
              chatHistory={chatHistory}
              onSendMessage={handleSendMessage}
              onClearHistory={() => setChatHistory([])}
              voiceEnabled={voiceEnabled}
              onToggleVoice={() => setVoiceEnabled(!voiceEnabled)}
            />
          )}

          {activeTab === "Course Viewer" && (
            <CourseViewerView 
              onLoadCodeToPlayground={handleLoadCodeToPlayground}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === "Code Playground" && (
            <CodePlaygroundView 
              initialCode={playgroundCode || undefined}
              initialLanguage={playgroundLanguage || undefined}
            />
          )}

          {activeTab === "Robotics Lab" && <RoboticsLabView />}

          {activeTab === "Voice Assistant" && <VoiceAssistantView />}

          {activeTab === "Saved Notes" && <SavedNotesView />}

          {activeTab === "Settings" && <SettingsView userEmail={userEmail} />}
        </main>
      </div>

      {/* Floating circulaire AI Emoji Assistant badge in bottom-right corner */}
      <FloatingAIEmojiButton />
    </div>
  );
}
