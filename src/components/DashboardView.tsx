import React, { useState } from "react";
import { 
  Flame, Award, Target, Activity, Sparkles, BookOpen, 
  ArrowRight, Compass, Terminal, Shield, Newspaper, RefreshCw 
} from "lucide-react";

interface DashboardViewProps {
  userEmail: string;
  onNavigate: (tab: string) => void;
  onLoadRoadmapToTutor: (subject: string, data: any) => void;
}

export function DashboardView({ userEmail, onNavigate, onLoadRoadmapToTutor }: DashboardViewProps) {
  const [selectedSubject, setSelectedSubject] = useState("LLM Engineering");
  const [skillLevel, setSkillLevel] = useState("Beginner");
  const [generatingRoadmap, setGeneratingRoadmap] = useState(false);
  const [synthesizedRoadmap, setSynthesizedRoadmap] = useState<any>(null);

  const fetchRoadmap = async () => {
    setGeneratingRoadmap(true);
    setSynthesizedRoadmap(null);
    try {
      const resp = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: selectedSubject, level: skillLevel })
      });
      const resData = await resp.json();
      if (resData.success && resData.data) {
        setSynthesizedRoadmap(resData.data);
      }
    } catch (err) {
      console.error("Synthesizer Error:", err);
    } finally {
      setGeneratingRoadmap(false);
    }
  };

  const aiNews = [
    { title: "Gemini 3.5-Flash rolls out globally with advanced multimodal logical reasoning", time: "2 hrs ago", source: "ETech Science" },
    { title: "C++26 specifications near consensus: focus on memory safety and static reflections", time: "5 hrs ago", source: "Systems Weekly" },
    { title: "Autonomous ESP32 drones demonstrate co-op pathfinding inside GPS-denied tunnels", time: "1 day ago", source: "Robotics Today" }
  ];

  return (
    <div className="space-y-6" id="dashboard-container">
      {/* Hero Welcome banner */}
      <div className="relative p-6 rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-950/40 via-purple-950/30 to-slate-900/60 overflow-hidden" id="welcome-banner">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full filter blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-purple-500/10 rounded-full filter blur-2xl -z-10 pointer-events-none" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-cyan-400/30 bg-cyan-950/40 text-cyan-400 mb-3 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" /> ETech Core Online
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-2">
              Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">{userEmail.split('@')[0]}</span>
            </h1>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              Your futuristic cognitive training hub is operational. You are active in the top <span className="text-cyan-400 font-semibold font-mono">4.2%</span> of software developers this week!
            </p>
          </div>
          
          <div className="flex gap-4 p-3 rounded-lg bg-slate-900/40 border border-slate-800 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <div className="p-2.5 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-400">
                <Flame className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <div className="text-lg font-bold text-white font-mono">14 Days</div>
                <div className="text-xs text-slate-400">Streak Nodes</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Key Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="stats-grid">
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/50 hover:border-slate-700/80 transition group">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Courses Active</span>
            <BookOpen className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-1.5 font-mono">4 / 4</div>
          <div className="text-xs text-slate-400 mt-2 flex items-center gap-1">
            <span className="text-emerald-400 font-mono font-medium">82%</span> overall completion index
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/50 hover:border-slate-700/80 transition group">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Coding Credits</span>
            <Terminal className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-1.5 font-mono">Unlimited</div>
          <div className="text-xs text-slate-400 mt-2">
            Dynamic simulated sandbox enabled
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/50 hover:border-slate-700/80 transition group">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Certificates Lock</span>
            <Award className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-1.5 font-mono">2 Ready</div>
          <div className="text-xs text-slate-400 mt-2 flex items-center gap-1">
            Solve <span className="text-yellow-400 font-mono">1 more</span> mini project to unlock
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/50 hover:border-slate-700/80 transition group">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Automation Quizzes</span>
            <Target className="w-4 h-4 text-pink-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-1.5 font-mono">12 Passed</div>
          <div className="text-xs text-slate-400 mt-2">
            100% answers verified by ETech AI
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-tools">
        {/* Course recommendations & dynamic interactive AI Synthesizer */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-xl border border-slate-800 bg-slate-950/60 backdrop-blur-md">
            <h2 className="text-base font-bold text-white flex items-center gap-2 mb-4">
              <Compass className="w-4 h-4 text-cyan-400" /> ETech AI Roadmap Synthesizer
            </h2>
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              Synthesize an instant 5-step engineering blueprint optimized using deep learning metrics. Pick your topic & level to construct custom courses:
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <div className="flex-1">
                <label className="block text-xs text-slate-400 mb-1 font-mono font-medium">Topic Domain</label>
                <select 
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full text-xs p-2 rounded border border-slate-800 bg-slate-900 text-slate-200 outline-none focus:border-cyan-500/50"
                >
                  <option value="LLM Engineering & Fine Tuning">LLM & Fine-Tuning Engineering</option>
                  <option value="Computer Vision with PyTorch">Computer Vision with PyTorch</option>
                  <option value="ROS2 Autonomous Robotics Systems">ROS2 Autonomous Robotics</option>
                  <option value="ESP32 Smart Agriculture IoT">ESP32 Smart IoT Systems</option>
                  <option value="Generative Music & Audio Synthesis">Generative Voice & Music AI</option>
                  <option value="Rust for High-Frequency Systems">Rust for Performance Engineering</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1 font-mono font-medium">Target Level</label>
                <select 
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(e.target.value)}
                  className="w-full text-xs p-2 rounded border border-slate-800 bg-slate-900 text-slate-200 outline-none focus:border-cyan-500/50"
                >
                  <option value="Beginner">Beginner (Concept Laying)</option>
                  <option value="Intermediate">Intermediate (Custom APIs)</option>
                  <option value="Advanced">Advanced (Production Optimized)</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={fetchRoadmap}
                  disabled={generatingRoadmap}
                  className="w-full sm:w-auto px-4 py-2 border border-cyan-400/50 rounded text-xs text-cyan-400 hover:bg-cyan-400/10 transition font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${generatingRoadmap ? "animate-spin" : ""}`} />
                  {generatingRoadmap ? "Synthesizing..." : "Synthesize Matrix"}
                </button>
              </div>
            </div>

            {/* Generated results rendering beautifully layout */}
            {synthesizedRoadmap && (
              <div className="border border-slate-800 p-4 rounded-lg bg-slate-900/40 space-y-3 animate-fadeIn">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-1">
                      <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" /> {synthesizedRoadmap.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{synthesizedRoadmap.description}</p>
                  </div>
                  <button 
                    onClick={() => onLoadRoadmapToTutor(selectedSubject, synthesizedRoadmap)}
                    className="px-2 py-1 rounded bg-purple-900/50 hover:bg-purple-800/80 text-purple-300 border border-purple-500/30 text-[10px] font-mono hover:text-white transition cursor-pointer"
                  >
                    Open with AI Tutor
                  </button>
                </div>

                <div className="space-y-2 pt-2">
                  {synthesizedRoadmap.checkpoints?.map((cp: any, idx: number) => (
                    <div key={idx} className="flex gap-3 text-xs border-l border-slate-800 pl-4 relative group">
                      <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-cyan-400 border-2 border-slate-900 group-hover:scale-110 transition" />
                      <div className="flex-1 pb-2">
                        <div className="flex justify-between">
                          <span className="font-semibold text-white">{cp.title}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{cp.duration}</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {cp.concepts?.map((c: string, ci: number) => (
                            <span key={ci} className="text-[9px] bg-slate-900 px-1.5 py-0.5 border border-slate-800 text-slate-400 rounded">
                              {c}
                            </span>
                          ))}
                        </div>
                        <div className="text-[10px] text-cyan-300 mt-1">
                          <span className="text-slate-500 font-mono">Milestone Project:</span> {cp.project}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Start Launcher Card */}
          <div className="p-5 rounded-xl border border-slate-800 bg-slate-950/40">
            <h3 className="text-sm font-bold text-white mb-3">Core Training Channels</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div 
                onClick={() => onNavigate("Course Viewer")}
                className="p-3 border border-slate-800 hover:border-slate-700 bg-slate-900/30 rounded-lg hover:bg-slate-900/60 transition cursor-pointer flex justify-between items-center group"
              >
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-cyan-400 transition">Python Core Automation</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Slices, Decorators, and scripting systems</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:translate-x-1 group-hover:text-cyan-400 transition" />
              </div>

              <div 
                onClick={() => onNavigate("Course Viewer")}
                className="p-3 border border-slate-800 hover:border-slate-700 bg-slate-900/30 rounded-lg hover:bg-slate-900/60 transition cursor-pointer flex justify-between items-center group"
              >
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-purple-400 transition">Neural Networks & Vectors</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Master Transformers and Multi-head layers</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:translate-x-1 group-hover:text-purple-400 transition" />
              </div>

              <div 
                onClick={() => onNavigate("Robotics Lab")}
                className="p-3 border border-slate-800 hover:border-slate-700 bg-slate-900/30 rounded-lg hover:bg-slate-900/60 transition cursor-pointer flex justify-between items-center group"
              >
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-cyan-400 transition">ESP32 IoT Prototyping</h4>
                  <p className="text-[10px] text-slate-400 mt-1">GPIO control, WiFi and sensor integrations</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:translate-x-1 group-hover:text-cyan-400 transition" />
              </div>

              <div 
                onClick={() => onNavigate("Code Playground")}
                className="p-3 border border-slate-800 hover:border-slate-700 bg-slate-900/30 rounded-lg hover:bg-slate-900/60 transition cursor-pointer flex justify-between items-center group"
              >
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-purple-400 transition">Interactive Code Playground</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Multi-language environment with AI autocomplete</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:translate-x-1 group-hover:text-purple-400 transition" />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar panels: Security Core and AI News Ticker */}
        <div className="space-y-4">
          {/* Daily AI Engineering Bulletin Ticker */}
          <div className="p-4 rounded-xl border border-blue-950/40 bg-slate-950/60">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-cyan-400">
                <Newspaper className="w-3.5 h-3.5" /> Core Feed
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </h3>

            <div className="space-y-3">
              {aiNews.map((news, itemIdx) => (
                <div key={itemIdx} className="p-2.5 border border-slate-900 rounded bg-slate-900/20 hover:bg-slate-900/50 transition">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono text-cyan-400">{news.source}</span>
                    <span className="text-[9px] text-slate-500">{news.time}</span>
                  </div>
                  <h4 className="text-[11px] text-slate-300 font-medium mt-1 leading-relaxed">{news.title}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Secure Workspace Status */}
          <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/20 space-y-3">
            <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-purple-400" /> Cognitive Shield Active
            </h3>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              All interactions, compilation traces, and voice outputs are encrypted. Your neural telemetry models run fully server-side under dynamic sandboxing.
            </p>
            <div className="flex items-center justify-between pt-1 border-t border-slate-900 text-[10px] font-mono text-slate-500">
              <span>VM Node</span>
              <span className="text-cyan-400">Online</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
