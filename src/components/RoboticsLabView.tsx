import React, { useState } from "react";
import { 
  Cpu, Wrench, Sparkles, Clipboard, BookOpen, 
  Layers, Zap, RefreshCw, Radio, HardDrive 
} from "lucide-react";

export function RoboticsLabView() {
  const [projectIdea, setProjectIdea] = useState("ESP32 Room Temperature and OLED Alert Node");
  const [generating, setGenerating] = useState(false);
  const [circuitBlueprint, setCircuitBlueprint] = useState<any>(null);

  const fetchRoboticsExpert = async () => {
    setGenerating(true);
    setCircuitBlueprint(null);
    try {
      const resp = await fetch("/api/iot-expert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectIdea })
      });
      const data = await resp.json();
      if (data.success && data.data) {
        setCircuitBlueprint(data.data);
      }
    } catch (err) {
      console.error("Robotics hardware blueprint failure:", err);
    } finally {
      setGenerating(false);
    }
  };

  const preloadedHardware = [
    { name: "ESP32 DevKitC v4", category: "Core CPU", pins: "26 GPIOs, WiFi & Bluetooth" },
    { name: "Arduino Uno R3", category: "Microcontroller", pins: "14 Digital IO, 6 Analog Inputs" },
    { name: "HC-SR04 Ultrasonic Sensor", category: "Sensor", pins: "VCC, GND, Trig, Echo" },
    { name: "SSD1306 0.96 OLED (I2C)", category: "Display", pins: "VCC, GND, SCL, SDA" }
  ];

  return (
    <div className="space-y-6" id="robotics-laboratory-wrapper">
      <div className="p-6 rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-slate-950 via-[#0d0f20] to-slate-900">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-xl font-black text-white flex items-center gap-2">
              <Cpu className="text-indigo-400 animate-pulse w-5.5 h-5.5" /> Robotics & IoT Lab Console
            </h1>
            <p className="text-xs text-slate-300 max-w-xl mt-1 leading-relaxed">
              Design autonomous machines, interface ESP32 Wi-Fi nodes, and read real-time GPIO pins. Enter a project scope below to authorize ETech to synthesize your physical blueprints.
            </p>
          </div>
          
          <Radio className="w-10 h-10 text-indigo-400/20 hidden md:block animate-bounce" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Dynamic Hardware Blueprint Generator */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 border border-slate-800 rounded-xl bg-slate-950/40 space-y-4">
            <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" /> AI Hardware Assistant Blueprint Generator
            </h2>

            <div>
              <label className="block text-xs text-slate-400 mb-1 font-mono">Robotic Prototyping Goal</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={projectIdea}
                  onChange={(e) => setProjectIdea(e.target.value)}
                  className="flex-1 text-xs p-2.5 rounded border border-slate-800 bg-slate-900 text-slate-200 outline-none focus:border-cyan-500/50"
                  placeholder="e.g. ESP32 ultrasonic range finder with OLED alert buzzer"
                />
                
                <button
                  onClick={fetchRoboticsExpert}
                  disabled={generating || !projectIdea}
                  className="px-4 py-2 border border-indigo-500/50 bg-indigo-950/20 text-indigo-400 text-xs font-bold rounded hover:bg-indigo-500/10 transition flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${generating ? "animate-spin" : ""}`} />
                  {generating ? "Building..." : "Build Blueprints"}
                </button>
              </div>
            </div>

            {/* Simulated Circuit Blueprint Results */}
            {circuitBlueprint && (
              <div className="space-y-4 border border-slate-800 p-4 rounded-lg bg-slate-900/15 animate-fadeIn">
                <h3 className="text-sm font-bold text-white border-b border-slate-900 pb-2 flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-purple-400" /> Blueprint File: {circuitBlueprint.projectName}
                </h3>

                {/* Components Checkbox Item */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Required Component Matrix:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {circuitBlueprint.components?.map((comp: string, idx: number) => (
                      <div key={idx} className="p-2 border border-slate-900 rounded bg-slate-900 text-xs text-slate-300 flex items-center gap-2">
                        <Wrench className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{comp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pin Wiring steps */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">GPIO Pin Mapping & Instructions:</span>
                  <ol className="list-decimal list-inside text-xs text-slate-400 space-y-1 bg-slate-950/40 p-3 rounded border border-slate-900">
                    {circuitBlueprint.wiringSteps?.map((wire: string, idx: number) => (
                      <li key={idx} className="leading-relaxed pl-1">{wire}</li>
                    ))}
                  </ol>
                </div>

                {/* Hardware Schematics Design ASCII */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">ASCII Circuit Schematic Layout:</span>
                  <pre className="p-4 bg-black/90 text-yellow-400 text-[10px] font-mono rounded overflow-x-auto leading-relaxed border border-yellow-500/10">
                    <code>{circuitBlueprint.asciiCircuit}</code>
                  </pre>
                </div>

                {/* Controller Code Block */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span>MICRO-CONTROLLER CORE SKETCH (C++ / ARDUINO)</span>
                    <button
                      onClick={() => navigator.clipboard.writeText(circuitBlueprint.microcontrollerCode)}
                      className="text-cyan-400 hover:underline cursor-pointer"
                    >
                      Copy Code
                    </button>
                  </div>
                  <pre className="p-4 bg-[#050914] text-cyan-300 text-xs font-mono rounded overflow-x-auto border border-slate-900">
                    <code>{circuitBlueprint.microcontrollerCode}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Hardware database and specifications */}
        <div className="space-y-4">
          {/* Diagnostic Core Pins */}
          <div className="p-4 rounded-xl border border-slate-900 bg-slate-950/60 font-mono text-xs space-y-3">
            <h3 className="text-xs font-extrabold text-white flex items-center gap-2 font-sans">
              <HardDrive className="w-4 h-4 text-cyan-400 animate-pulse" /> GPIO Library Database
            </h3>
            <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
              Quick reference for standard micro-controller modules registered inside the ETech training environment:
            </p>

            <div className="space-y-2.5">
              {preloadedHardware.map((hw, idx) => (
                <div key={idx} className="p-2 border border-slate-900 bg-slate-900/30 rounded">
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-200">{hw.name}</span>
                    <span className="text-[9px] text-indigo-400 bg-indigo-950/40 px-1 border border-indigo-500/20 rounded">{hw.category}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">{hw.pins}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Arduino Lab tips */}
          <div className="p-4 rounded-xl border border-slate-900 bg-slate-950/30 text-xs space-y-2 text-slate-300">
            <h4 className="font-bold text-white flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" /> Lab Directive
            </h4>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Always protect physical boards by grounding connections first. Use pull-up resistors for sensitive GPIO triggers like digital buttons to keep pins logic stable.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
