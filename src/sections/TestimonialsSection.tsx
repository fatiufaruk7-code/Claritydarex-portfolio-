import React from 'react';
import { motion } from 'motion/react';
import {
  UserCheck,
  Key,
  CheckCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Quote,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { COMMITMENTS_DATA, TESTIMONIALS_DATA } from '../data/testimonials';
import { ClassicIcon, type ClassicIconVariant } from '../components/ClassicIcon';

export const TestimonialsSection: React.FC = () => {
  const commitments = COMMITMENTS_DATA;
  const testimonials = TESTIMONIALS_DATA;

  const getIconData = (iconName: string): { icon: LucideIcon; variant: ClassicIconVariant } => {
    switch (iconName) {
      case 'UserCheck':
        return { icon: UserCheck, variant: 'sapphire' };
      case 'Key':
        return { icon: Key, variant: 'amber' };
      case 'CheckCircle':
        return { icon: CheckCircle, variant: 'emerald' };
      case 'ShieldCheck':
      default:
        return { icon: ShieldCheck, variant: 'platinum' };
    }
  };

  return (
    <section id="commitments" className="py-24 bg-[#080909] border-t border-[#292E2C] relative">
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
            Client Commitment &amp; Guarantees
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Our Work Ethic &amp; Ironclad Project Guarantees.
          </h2>
          <p className="mt-4 text-[#A1A8A5] text-base sm:text-lg leading-relaxed">
            We hold ourselves to transparent standards: direct communication with your engineer, milestone verification, and complete intellectual property ownership.
          </p>
        </motion.div>

        {/* Commitments Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {commitments.map((item, index) => {
            const { icon, variant } = getIconData(item.iconName);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <ClassicIcon
                    icon={icon}
                    size="md"
                    variant={variant}
                    strokeWidth={1.5}
                    className="mb-5"
                  />

                  <div className="text-xs font-mono text-[#C8FF35] mb-1">
                    {item.subtitle}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#C8FF35] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A1A8A5] leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#292E2C]">
                  <div className="flex items-center gap-2 text-xs font-medium text-white">
                    <CheckCircle className="w-3.5 h-3.5 text-[#C8FF35] shrink-0" strokeWidth={1.8} />
                    <span>{item.guarantee}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Published Client Testimonials (if available) */}
        {testimonials.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#292E2C] space-y-8">
            <div className="max-w-2xl">
              <span className="text-xs font-mono text-[#C8FF35] uppercase tracking-wider font-semibold">
                Verified Partner Feedback
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight mt-1">
                Client Testimonials &amp; Performance Endorsements
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-[#171A1A] border border-[#292E2C] rounded-xl p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#C8FF35]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < t.rating ? 'fill-[#C8FF35] text-[#C8FF35]' : 'text-[#292E2C]'
                            }`}
                          />
                        ))}
                      </div>
                      <Quote className="w-5 h-5 text-[#292E2C]" />
                    </div>

                    <p className="text-sm text-[#A1A8A5] italic leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#292E2C] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#202424] border border-[#292E2C] flex items-center justify-center text-xs font-bold text-[#C8FF35]">
                        {t.avatarText}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{t.clientName}</h4>
                        <p className="text-xs text-[#A1A8A5]">
                          {t.clientRole} {t.company && `&middot; ${t.company}`}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Transparent Review Policy Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.35 }}
          className="mt-12 p-6 rounded-xl bg-[#171A1A] border border-[#292E2C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <ClassicIcon icon={Sparkles} size="sm" variant="sapphire" strokeWidth={1.5} />
            <div>
              <h3 className="text-sm font-semibold text-white">
                Darex Quality &amp; Milestone Transparency Commitment
              </h3>
              <p className="text-xs text-[#A1A8A5] mt-0.5">
                Every project is subject to milestone code reviews, automated CI verification, and guaranteed handover warranties.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#C8FF35] hover:bg-[#d6ff66] text-[#080909] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
