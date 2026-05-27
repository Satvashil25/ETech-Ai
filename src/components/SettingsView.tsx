import React from "react";
import { User, Shield, Info, HardDrive, Compass, Server } from "lucide-react";

export function SettingsView({ userEmail }: { userEmail: string }) {
  return (
    <div className="space-y-6" id="settings-container">
      <div className="p-5 border border-slate-900 rounded-xl bg-slate-950/40 space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <User className="w-4 h-4 text-cyan-400" /> Account Specifications
        </h2>
        
        <div className="space-y-3 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="block text-[10px] uppercase font-mono text-slate-500">Learner Account Node</span>
              <span className="text-xs text-slate-200 mt-1 block font-mono bg-slate-900 px-3 py-1.5 rounded border border-slate-900">{userEmail}</span>
            </div>

            <div>
              <span className="block text-[10px] uppercase font-mono text-slate-500">Curriculum Tier</span>
              <span className="text-xs text-slate-200 mt-1 block font-mono bg-slate-900 px-3 py-1.5 rounded border border-slate-900">Developer License (Pro Unlimited)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Core telemetry details */}
        <div className="p-5 border border-slate-900 rounded-xl bg-slate-950/40 space-y-4">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-1.5">
            <Server className="w-4 h-4 text-purple-400" /> Cognitive VM Telemetry
          </h3>

          <div className="space-y-2.5 font-mono text-[10px] text-slate-400">
            <div className="flex justify-between border-b border-slate-900/60 pb-1.5">
              <span>Dev Server IP</span>
              <span className="text-cyan-400">https://ais-dev-5vsmgbwn2kfzl26ng3hgpv-40030398795.asia-southeast1.run.app</span>
            </div>
            <div className="flex justify-between border-b border-slate-900/60 pb-1.5">
              <span>Port Bindings</span>
              <span className="text-slate-200">3000 (Internal Ingress Proxy)</span>
            </div>
            <div className="flex justify-between border-b border-slate-900/60 pb-1.5">
              <span>AI Engine Core</span>
              <span className="text-emerald-400">Gemini 3.5-Flash</span>
            </div>
            <div className="flex justify-between">
              <span>Encryptions Lock</span>
              <span className="text-slate-200">256-bit AES</span>
            </div>
          </div>
        </div>

        {/* Workspace details */}
        <div className="p-5 border border-slate-900 rounded-xl bg-slate-950/40 space-y-4">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-cyan-400" /> Security Compliance
          </h3>

          <p className="text-xs text-slate-300 leading-relaxed">
            In compliance with general workspace models, API keys and secrets are loaded dynamically via the server backend environment from secure developer sectors. Browser injection is blocked.
          </p>

          <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
            <Info className="w-3.5 h-3.5 text-slate-600" />
            <span>Telemetry certified on May 27, 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
