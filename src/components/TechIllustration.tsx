import React from 'react';
import { ShieldCheck, Activity, Terminal, Zap, CheckCircle2, Globe, Cpu } from 'lucide-react';
import { ClassicIcon } from './ClassicIcon';

export const TechIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-lg lg:max-w-none mx-auto select-none" id="tech-illustration-hero">
      {/* Main Architectural Frame */}
      <div className="relative z-10 bg-[#171A1A] border border-[#292E2C] rounded-2xl p-5 sm:p-6">
        
        {/* Window controls bar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#292E2C]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#292E2C] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#292E2C] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#C8FF35] inline-block" />
            <span className="ml-2 text-xs font-mono text-[#A1A8A5] font-medium">darex-core-engine.ts</span>
          </div>
          <span className="text-[11px] font-mono text-[#C8FF35] tracking-wider uppercase font-medium">
            Production Ready
          </span>
        </div>

        {/* Code / Architecture preview block */}
        <div className="bg-[#080909] rounded-xl p-4 font-mono text-xs border border-[#292E2C] overflow-hidden text-[#A1A8A5]">
          <div className="flex items-center gap-2 text-[#A1A8A5] mb-3 text-[11px]">
            <Terminal className="w-3.5 h-3.5 text-[#C8FF35]" strokeWidth={1.6} />
            <span>darex.systems · architecture-orchestrator</span>
          </div>
          <div className="space-y-1.5 leading-relaxed">
            <p>
              <span className="text-[#A1A8A5]">const</span>{' '}
              <span className="text-white font-semibold">digitalArchitecture</span> ={' '}
              <span className="text-[#A1A8A5]">await</span> Darex.<span className="text-[#C8FF35]">engineer</span>({`{`}
            </p>
            <p className="pl-4">
              performance: <span className="text-[#C8FF35]">"sub-second"</span>,
            </p>
            <p className="pl-4">
              scalability: <span className="text-white">"enterprise-scale"</span>,
            </p>
            <p className="pl-4">
              resilience: <span className="text-white">"zero-downtime"</span>,
            </p>
            <p className="pl-4">
              designSystem: <span className="text-[#C8FF35]">"bespoke-brand"</span>
            </p>
            <p>{`});`}</p>
            <div className="pt-2.5 mt-2 border-t border-[#292E2C] flex items-center gap-2 text-[#C8FF35] text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
              <span>Pipeline verified · 100% type-safe build</span>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-[#202424] border border-[#292E2C] rounded-xl p-3.5 flex items-start gap-3">
            <ClassicIcon icon={Zap} size="sm" variant="sapphire" strokeWidth={1.5} />
            <div>
              <div className="text-[11px] text-[#A1A8A5] font-medium">Performance Score</div>
              <div className="text-lg font-bold text-white tracking-tight tabular-nums">99.8%</div>
              <div className="text-[11px] text-[#C8FF35]">Optimal LCP &amp; FCP</div>
            </div>
          </div>

          <div className="bg-[#202424] border border-[#292E2C] rounded-xl p-3.5 flex items-start gap-3">
            <ClassicIcon icon={ShieldCheck} size="sm" variant="platinum" strokeWidth={1.5} />
            <div>
              <div className="text-[11px] text-[#A1A8A5] font-medium">Architecture Standard</div>
              <div className="text-lg font-bold text-white tracking-tight tabular-nums">100%</div>
              <div className="text-[11px] text-[#A1A8A5]">Clean Type-Safe Code</div>
            </div>
          </div>
        </div>

        {/* Footer Strip */}
        <div className="mt-4 pt-3.5 border-t border-[#292E2C] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A8A5]">
          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-[#C8FF35]" strokeWidth={1.5} />
            <span className="text-white font-medium">Responsive Cross-Device Architecture</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#A1A8A5]">
            <Cpu className="w-3.5 h-3.5 text-[#C8FF35]" strokeWidth={1.5} />
            <span>Modern Toolchain</span>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Accent Bar */}
      <div className="mt-3 bg-[#111313] border border-[#292E2C] rounded-xl p-3.5 hidden sm:flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ClassicIcon icon={Activity} size="sm" variant="sapphire" strokeWidth={1.5} />
          <div>
            <div className="text-xs font-semibold text-white">Engineering Quality</div>
            <div className="text-[11px] text-[#A1A8A5]">Custom TypeScript &amp; Tailwind CSS</div>
          </div>
        </div>
        <span className="text-[11px] font-mono text-[#C8FF35]">v2026</span>
      </div>
    </div>
  );
};
