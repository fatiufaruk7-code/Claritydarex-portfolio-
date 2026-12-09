import React from 'react';
import { motion } from 'motion/react';
import {
  Cpu,
  Palette,
  Smartphone,
  ShieldCheck,
  MessageSquare,
  Users,
  TrendingUp,
  CheckCircle,
  type LucideIcon,
} from 'lucide-react';
import { WHY_CHOOSE_DAREX } from '../data/company';
import { ClassicIcon, type ClassicIconVariant } from '../components/ClassicIcon';

export const WhyChooseSection: React.FC = () => {
  const getIconData = (iconName: string): { icon: LucideIcon; variant: ClassicIconVariant } => {
    switch (iconName) {
      case 'Cpu':
        return { icon: Cpu, variant: 'sapphire' };
      case 'Palette':
        return { icon: Palette, variant: 'platinum' };
      case 'Smartphone':
        return { icon: Smartphone, variant: 'sapphire' };
      case 'ShieldCheck':
        return { icon: ShieldCheck, variant: 'emerald' };
      case 'MessageSquare':
        return { icon: MessageSquare, variant: 'amber' };
      case 'Users':
        return { icon: Users, variant: 'platinum' };
      case 'TrendingUp':
      default:
        return { icon: TrendingUp, variant: 'sapphire' };
    }
  };

  return (
    <section id="why-darex" className="py-24 bg-[#080909] border-t border-[#292E2C] relative">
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
            The Darex Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Why Forward-Looking Businesses Choose to Build With Darex.
          </h2>
          <p className="mt-4 text-[#A1A8A5] text-base sm:text-lg leading-relaxed">
            We partner with businesses seeking durable engineering and distinctive digital presence, grounded in clear communication and transparent execution.
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_DAREX.map((item, index) => {
            const { icon, variant } = getIconData(item.iconName);
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="group bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 rounded-xl p-6 sm:p-7 transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <ClassicIcon
                    icon={icon}
                    size="md"
                    variant={variant}
                    strokeWidth={1.5}
                    className="mb-5"
                  />
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#C8FF35] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A1A8A5] leading-relaxed">{item.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#292E2C] flex items-center gap-2 text-xs text-[#A1A8A5]">
                  <CheckCircle className="w-3.5 h-3.5 text-[#C8FF35] shrink-0" strokeWidth={1.8} />
                  <span>Enterprise Quality Standard</span>
                </div>
              </motion.div>
            );
          })}

          {/* Value Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.3, delay: WHY_CHOOSE_DAREX.length * 0.04 }}
            className="bg-[#202424] border border-[#C8FF35]/40 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#C8FF35] font-semibold mb-3">
                Operating Promise
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Our Operating Promise</h3>
              <p className="text-sm text-[#A1A8A5] leading-relaxed">
                No bloated retainers. No generic boilerplate. Direct collaboration with senior engineers and designers focused solely on elevating your business.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-[#292E2C] text-xs font-mono text-[#C8FF35] font-medium">
              Architected for Resilience
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
