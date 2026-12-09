import React from 'react';
import { motion } from 'motion/react';
import {
  Code2,
  Palette,
  Layout,
  Briefcase,
  ShoppingBag,
  Wrench,
  Layers,
  ArrowRight,
  Check,
  type LucideIcon,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/services';
import { ClassicIcon } from '../components/ClassicIcon';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const services = SERVICES_DATA;

  const getIconComponent = (iconName: string): LucideIcon => {
    switch (iconName) {
      case 'Code2':
        return Code2;
      case 'Palette':
        return Palette;
      case 'Layout':
        return Layout;
      case 'Briefcase':
        return Briefcase;
      case 'ShoppingBag':
        return ShoppingBag;
      case 'Wrench':
        return Wrench;
      case 'Layers':
      default:
        return Layers;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#080909] border-t border-[#292E2C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-wider text-[#C8FF35] font-semibold mb-3">
              Specialized Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              Comprehensive Services Engineered for High-Growth Companies.
            </h2>
            <p className="mt-4 text-[#A1A8A5] text-base sm:text-lg leading-relaxed">
              From architectural discovery and bespoke UI/UX design to enterprise-grade web engineering and ongoing maintenance, Darex delivers end-to-end digital excellence.
            </p>
          </div>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className="group relative bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 rounded-xl p-7 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                {/* Header Icon & Unboxed Tag */}
                <div className="flex items-center justify-between mb-6">
                  <ClassicIcon
                    icon={getIconComponent(service.iconName)}
                    size="lg"
                    variant="sapphire"
                    strokeWidth={1.5}
                  />
                  <span className="text-[11px] font-mono tracking-wider text-[#A1A8A5] uppercase">
                    {String(index + 1).padStart(2, '0')} &middot; {service.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-[#C8FF35] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-[#A1A8A5] leading-relaxed">
                  {service.description}
                </p>

                {/* Key Features List */}
                <div className="mt-6 pt-5 border-t border-[#292E2C] space-y-2.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#A1A8A5] block mb-2 font-semibold">
                    Key Scope Deliverables
                  </span>
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-white">
                      <Check className="w-3.5 h-3.5 text-[#C8FF35] shrink-0" strokeWidth={2} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Link */}
              <div className="mt-7 pt-4 border-t border-[#292E2C]">
                <button
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#C8FF35] hover:text-[#d6ff66] transition-colors cursor-pointer group/btn"
                >
                  <span>Request Proposal for this Service</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
