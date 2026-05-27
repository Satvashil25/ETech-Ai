import React, { useState } from "react";
import { 
  Play, Terminal, Code, Sparkles, Clipboard, 
  HelpCircle, RefreshCw, AlertCircle, CheckCircle, Info
} from "lucide-react";

interface CodePlaygroundViewProps {
  initialCode?: string;
  initialLanguage?: string;
}

export function CodePlaygroundView({ initialCode, initialLanguage }: CodePlaygroundViewProps) {
  const [code, setCode] = useState(initialCode || `def calculate_fibonacci(n):
    # Returns the Fibonacci list up to level n
    seq = [0, 1]
    while len(seq) < n:
      seq.append(seq[-1] + seq[-2])
    return seq[:n]

print("Fibonacci sequence:", calculate_fibonacci(8))
`);
  const [language, setLanguage] = useState(initialLanguage || "python");
  const [isRunning, setIsRunning] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string>("Simulator operational. Input active code above and press Execute.");
  const [terminalStatus, setTerminalStatus] = useState<"idle" | "success" | "error">("idle");
  const [explanation, setExplanation] = useState<string>("");
  const [explaining, setExplaining] = useState(false);

  const selectLanguage = (lang: string) => {
    setLanguage(lang);
    if (lang === "python") {
      setCode(`def greet_automaton(agent_id):
    print(f"Booting autonomous agent: {agent_id}")
    for idx in range(3):
        print(f"Checking hardware sync node {idx}...")
    return "All nodes confirmed."

print(greet_automaton("Artemis-4"))
`);
    } else if (lang === "cpp") {
      setCode(`#include <iostream>
#include <vector>

int main() {
    std::vector<std::string> sensors = {"GPS", "Lidar", "IMU"};
    std::cout << "Booting Robotic System..." << std::endl;
    for (const auto& sensor : sensors) {
        std::cout << "Loading sensor node: " << sensor << std::endl;
    }
    return 0;
}
`);
    }
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setTerminalOutput("Connecting to sandboxed virtual compiler standard-out...");
    setTerminalStatus("idle");
    setExplanation("");
    try {
      const resp = await fetch("/api/run-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language })
      });
      const data = await resp.json();
      if (data.success && data.data) {
        setTerminalOutput(data.data.output);
        setTerminalStatus(data.data.status === "success" ? "success" : "error");
        setExplanation(data.data.explanation);
      } else {
        setTerminalOutput("Virtual workspace collapsed: Failed to retrieve compiled stdout stream.");
        setTerminalStatus("error");
      }
    } catch (err: any) {
      setTerminalOutput(`Standard execution error: ${err.message}`);
      setTerminalStatus("error");
    } finally {
      setIsRunning(false);
    }
  };

  const handleExplainCode = async () => {
    setExplaining(true);
    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: `Explain this code line-by-line and point out potential bugs or optimizations:\n\n\`\`\`${language}\n${code}\n\`\`\`` 
        })
      });
      const data = await resp.json();
      if (data.success) {
        setExplanation(data.response);
      }
    } catch (err) {
      console.error("Explainer failed:", err);
    } finally {
      setExplaining(false);
    }
  };

  const lineCount = code.split("\n").length;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 8) }, (_, i) => i + 1);

  return (
    <div className="space-y-4" id="code-playground-container">
      <div className="flex justify-between items-center p-3 border border-slate-900 bg-slate-950/60 rounded-xl">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">ETech Custom Virtual IDE</span>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => selectLanguage("python")}
            className={`px-3 py-1 rounded text-xs font-mono font-medium border cursor-pointer ${
              language === "python" ? "border-cyan-400/50 bg-cyan-950/25 text-cyan-400" : "border-slate-800 text-slate-400"
            }`}
          >
            Python
          </button>
          <button 
            onClick={() => selectLanguage("cpp")}
            className={`px-3 py-1 rounded text-xs font-mono font-medium border cursor-pointer ${
              language === "cpp" ? "border-purple-400/50 bg-purple-950/25 text-purple-400" : "border-slate-800 text-slate-400"
            }`}
          >
            C++
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Visual Line Number code input panel */}
        <div className="flex flex-col border border-slate-800/80 rounded-xl bg-[#070b14] overflow-hidden">
          <div className="flex justify-between items-center px-4 py-2 border-b border-slate-900 bg-slate-950/85">
            <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
              <Code className="w-3 h-3 text-purple-400" /> workspace.{language === "python" ? "py" : "cpp"}
            </span>
            <button
              onClick={() => navigator.clipboard.writeText(code)}
              className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 font-mono transition cursor-pointer"
            >
              <Clipboard className="w-3 h-3" /> Copy Core
            </button>
          </div>

          <div className="flex flex-1 p-2 font-mono text-xs text-slate-300 relative">
            {/* Margins */}
            <div className="text-right text-slate-600 select-none pr-3 border-r border-slate-900/60 text-[11px] leading-relaxed">
              {lineNumbers.map((num) => (
                <div key={num}>{num}</div>
              ))}
            </div>

            {/* Input layer */}
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 bg-transparent px-3 outline-none border-none text-[11px] leading-relaxed font-mono resize-none h-[35vh] text-slate-200 placeholder-slate-600 focus:ring-0"
              spellCheck="false"
              placeholder="# Write systems automation and algorithms here..."
            />
          </div>

          {/* Quick Action bar underneath container */}
          <div className="flex gap-2 p-3 bg-slate-950/80 border-t border-slate-900">
            <button
              onClick={handleRunCode}
              disabled={isRunning}
              className="flex-1 px-4 py-2 bg-cyan-900/40 border border-cyan-400/50 text-cyan-400 text-xs font-bold rounded hover:bg-cyan-500/10 transition cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-40"
            >
              <Play className={`w-3.5 h-3.5 ${isRunning ? "animate-spin" : ""}`} />
              {isRunning ? "Running VM..." : "Execute Sandbox"}
            </button>

            <button
              onClick={handleExplainCode}
              disabled={explaining}
              className="px-4 py-2 border border-purple-500/40 hover:bg-purple-900/10 text-purple-300 text-xs font-bold rounded transition cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-40"
              title="Request ETech logic summary"
            >
              <Sparkles className={`w-3.5 h-3.5 ${explaining ? "animate-pulse" : ""}`} />
              {explaining ? "Consulting..." : "Explain Code"}
            </button>
          </div>
        </div>

        {/* Dynamic Simulator Output terminal container */}
        <div className="flex flex-col border border-slate-800 rounded-xl bg-slate-950/30 overflow-hidden">
          <div className="flex justify-between items-center px-4 py-2 border-b border-slate-900 bg-slate-950/85">
            <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
              <Terminal className="w-3 h-3 text-cyan-400" /> Sandboxed Compiler Standard Out
            </span>
            <div className="flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${
                terminalStatus === "success" 
                  ? "bg-emerald-500 animate-pulse" 
                  : terminalStatus === "error" 
                    ? "bg-red-500" 
                    : "bg-slate-500"
              }`} />
              <span className="text-[9px] font-mono text-slate-500 uppercase">{terminalStatus}</span>
            </div>
          </div>

          {/* Term out screens */}
          <div className="flex-1 p-4 font-mono text-xs bg-black/70 overflow-y-auto h-[25vh]">
            <span className="text-slate-600 select-none font-mono block">Node: host0@etech_sandboxed_vm</span>
            <span className="text-slate-600 select-none font-mono block">$ ./{language === "python" ? "python3 main.py" : "g++ main.cpp && ./a.out"}</span>
            <pre className={`mt-2 font-mono whitespace-pre-wrap ${
              terminalStatus === "success" 
                ? "text-emerald-400" 
                : terminalStatus === "error" 
                  ? "text-red-400" 
                  : "text-slate-300"
            }`}>
              {terminalOutput}
            </pre>
          </div>

          {/* Explanation pane if available */}
          {explanation && (
            <div className="p-4 border-t border-slate-900 bg-slate-900/30 overflow-y-auto h-[22vh]">
              <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1 mb-2">
                <Info className="w-3.5 h-3.5 text-cyan-400" /> Memory & Logic Walkthrough
              </h4>
              <p className="text-[11px] text-slate-300 leading-relaxed whitespace-pre-wrap">
                {explanation}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
