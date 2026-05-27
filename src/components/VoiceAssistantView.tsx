import React, { useState, useRef, useEffect } from "react";
import { Mic, MicOff, Volume2, Sparkles, Settings, Bot, Trash2 } from "lucide-react";

export function VoiceAssistantView() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [voiceLogs, setVoiceLogs] = useState<{ id: string; role: string; text: string; time: string }[]>([
    { id: "v-1", role: "ETech", text: "Voice neural nodes active. Wake word synchronized to: 'Hey ETech'", time: "10:42 AM" }
  ]);
  const [voiceAnimate, setVoiceAnimate] = useState(false);
  
  const recognitionRef = useRef<any>(null);

  // Initialize browser speech synthesis/recognition
  const toggleListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not fully supported in this browser. Please try Chrome or Edge.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setVoiceAnimate(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = false;
    rec.lang = "en-US";

    rec.onstart = () => {
      setIsListening(true);
      setVoiceAnimate(true);
      setTranscript("Initializing auditory receptors...");
    };

    rec.onresult = async (e: any) => {
      const lastIndex = e.results.length - 1;
      const term = e.results[lastIndex][0].transcript;
      if (term) {
        setTranscript(term);
        // Process speech via Gemini
        setVoiceLogs(prev => [...prev, {
          id: `usr-${Date.now()}`,
          role: "User",
          text: term,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);

        // Trigger Gemini server query
        setVoiceAnimate(true);
        try {
          const resp = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: `Reply compactly in 1-2 sentences: ${term}` })
          });
          const data = await resp.json();
          if (data.success && data.response) {
            setVoiceLogs(prev => [...prev, {
              id: `ai-${Date.now()}`,
              role: "ETech",
              text: data.response,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
            
            // Speak response text
            speakVoice(data.response);
          }
        } catch (err) {
          console.error("Speech parsing failure:", err);
        }
      }
    };

    rec.onerror = (e: any) => {
      console.error(e);
      setIsListening(false);
      setVoiceAnimate(false);
    };

    rec.onend = () => {
      setIsListening(false);
      setVoiceAnimate(false);
    };

    recognitionRef.current = rec;
    rec.start();
  };

  const speakVoice = (txt: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(txt);
    utterance.rate = 1.05;
    utterance.pitch = 1.0;
    
    utterance.onstart = () => setVoiceAnimate(true);
    utterance.onend = () => setVoiceAnimate(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const clearVoiceLogs = () => {
    setVoiceLogs([]);
    setTranscript("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="voice-assistant-tab">
      {/* Immersive soundwave controller area */}
      <div className="lg:col-span-2 space-y-4">
        <div className="p-6 border border-slate-800 rounded-xl bg-slate-950/40 flex flex-col items-center justify-center text-center relative h-[45vh] overflow-hidden">
          {/* Animated Glow backdrops */}
          <div className="absolute w-72 h-72 rounded-full bg-cyan-500/5 filter blur-3xl" />
          <div className="absolute w-40 h-40 rounded-full bg-purple-500/5 filter blur-2xl" />

          <div className="space-y-4 z-10 flex flex-col items-center">
            {/* Pulsing Core Sphere Avatar */}
            <button
              onClick={toggleListening}
              className={`w-28 h-28 rounded-full flex items-center justify-center relative cursor-pointer border transition duration-300 ${
                isListening 
                  ? "border-red-500 bg-red-950/20 shadow-[0_0_25px_rgba(239,68,68,0.3)] animate-pulse" 
                  : "border-cyan-500/40 bg-cyan-950/25 shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:scale-105"
              }`}
            >
              {isListening ? (
                <Mic className="w-10 h-10 text-red-400" />
              ) : (
                <Mic className="w-10 h-10 text-cyan-400" />
              )}
            </button>

            <div>
              <h2 className="text-sm font-bold text-white tracking-widest uppercase">
                {isListening ? "Auditory Channels Open" : "Speech Receptors Idle"}
              </h2>
              <p className="text-[10px] text-slate-400 mt-1 max-w-sm">
                {isListening ? "Say 'Hey ETech, what is Python?' to activate dynamic computing." : "Click central node to engage. Try saying: 'Brief me on self attention'"}
              </p>
            </div>

            {/* Simulated Audio Waveform Bar animations */}
            <div className="flex justify-center items-center gap-1.5 h-10 pt-2 w-48">
              {Array.from({ length: 9 }).map((_, waveIdx) => (
                <div 
                  key={waveIdx}
                  className={`w-1 rounded-full bg-gradient-to-t from-cyan-400 to-purple-400 transition-all ${
                    voiceAnimate 
                      ? "animate-pulse" 
                      : "opacity-40"
                  }`}
                  style={{ 
                    height: voiceAnimate ? `${Math.floor(Math.random() * 30) + 10}px` : "6px",
                    animationDelay: `${waveIdx * 100}ms`
                  }} 
                />
              ))}
            </div>
          </div>
        </div>

        {/* Floating Voice transcript text display */}
        <div className="p-4 border border-slate-900 rounded-xl bg-slate-950">
          <span className="text-[9px] font-mono text-slate-500 block uppercase tracking-widest mb-1.5">Acoustic transcript buffer:</span>
          <div className="text-xs text-slate-300 font-mono italic">
            {transcript || "(Auditory buffer presently empty. Tap trigger node to voice instructions.)"}
          </div>
        </div>
      </div>

      {/* Audit voice histories logs container */}
      <div className="space-y-4">
        <div className="p-4 border border-slate-900 rounded-xl bg-slate-950/60 h-[45vh] flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-slate-900 pb-2.5 mb-2.5">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-cyan-400" /> Speech Node Logs
              </h3>

              <button
                onClick={clearVoiceLogs}
                className="text-slate-500 hover:text-red-400 transition cursor-pointer"
                title="Flush voice cache logs"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3 overflow-y-auto h-[32vh] pr-1 scrollbar-thin">
              {voiceLogs.map((log) => (
                <div key={log.id} className="p-2.5 border border-slate-900 rounded bg-slate-950/40 text-xs">
                  <div className="flex justify-between items-center text-[10px] font-mono mb-1">
                    <span className={log.role === "User" ? "text-purple-400" : "text-cyan-400"}>{log.role}</span>
                    <span className="text-slate-600 font-light">{log.time}</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed font-sans">{log.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Dynamic Speech system specifications */}
        <div className="p-4 rounded-xl border border-slate-900 bg-slate-950/20 text-[10px] leading-relaxed text-slate-400 space-y-1">
          <span className="text-white font-semibold flex items-center gap-1 mb-1 font-sans">
            <Settings className="w-3.5 h-3.5 text-purple-400" /> Speech Engine Settings
          </span>
          <p>Acoustic Language: en0_US (English standard)</p>
          <p>Synthesis engine: Prebuilt Browser-Native WebSpeech SDK</p>
        </div>
      </div>
    </div>
  );
}
