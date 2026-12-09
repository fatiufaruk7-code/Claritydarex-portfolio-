import React from 'react';
import { motion } from 'motion/react';
import { Compass, PenTool, Code, Rocket, Check, type LucideIcon } from 'lucide-react';
import { WORK_PROCESS_STEPS } from '../data/company';
import { ClassicIcon, type ClassicIconVariant } from '../components/ClassicIcon';

export const ProcessSection: React.FC = () => {
  const getStepIconData = (index: number): { icon: LucideIcon; variant: ClassicIconVariant } => {
    switch (index) {
      case 0:
        return { icon: Compass, variant: 'sapphire' };
      case 1:
        return { icon: PenTool, variant: 'platinum' };
      case 2:
        return { icon: Code, variant: 'sapphire' };
      case 3:
      default:
        return { icon: Rocket, variant: 'emerald' };
    }
  };

  return (
    <section id="process" className="py-24 bg-[#111313] border-t border-[#292E2C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl mb-14"
        >
          <div className="text-xs font-mono uppercase tracking-wider text-[#C8FF35] font-semibold mb-3">
            Methodology &amp; Execution
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Our 4-Step Engineering &amp; Delivery Lifecycle.
          </h2>
          <p className="mt-4 text-[#A1A8A5] text-base sm:text-lg leading-relaxed">
            A battle-tested workflow ensuring transparency, predictable delivery milestones, and flawless technical execution from kickoff to launch.
          </p>
        </motion.div>

        {/* 4 Step Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {WORK_PROCESS_STEPS.map((step, idx) => {
            const { icon, variant } = getStepIconData(idx);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 rounded-xl p-6 relative flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  {/* Step number & icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-2xl font-mono font-extrabold text-[#A1A8A5] group-hover:text-[#C8FF35] transition-colors tabular-nums">
                      {step.stepNumber}
                    </span>
                    <ClassicIcon
                      icon={icon}
                      size="md"
                      variant={variant}
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#C8FF35] transition-colors">
                    {step.title}
                  </h3>
                  <div className="text-xs font-mono text-[#C8FF35] mb-3">
                    {step.subtitle}
                  </div>
                  <p className="text-sm text-[#A1A8A5] leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                {/* Deliverables List */}
                <div className="pt-4 border-t border-[#292E2C]">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#A1A8A5] font-semibold mb-2.5">
                    Key Deliverables
                  </div>
                  <ul className="space-y-2">
                    {step.deliverables.map((d, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2 text-xs text-white">
                        <Check className="w-3.5 h-3.5 text-[#C8FF35] shrink-0" strokeWidth={2} />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
