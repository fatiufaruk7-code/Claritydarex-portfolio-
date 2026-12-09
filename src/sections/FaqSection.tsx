import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowRight } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is the typical delivery timeline for a custom website or web app?',
    answer:
      'Timelines vary based on scope complexity. A high-performance corporate website or portfolio is typically delivered within 2 to 3 weeks. Comprehensive e-commerce systems, custom portals, or database-driven web applications typically range between 4 to 8 weeks, structured around sprint milestones with regular weekly reviews.',
  },
  {
    question: 'What core technologies and frameworks does Darex build with?',
    answer:
      'We specialize in modern, scalable technology stacks: React, TypeScript, Next.js, Vite, Tailwind CSS, Node.js, Express, PostgreSQL, REST APIs, and cloud deployments on Cloud Run, Vercel, and AWS. Every codebase is optimized for sub-second page loads, SEO indexing, and robust security.',
  },
  {
    question: 'Can Darex redesign or modernize our existing website?',
    answer:
      'Yes. Many of our clients have an existing website that is outdated, sluggish, or poor at generating leads. We audit your existing architecture, design a contemporary brand interface, modernize the underlying code, and ensure all existing SEO equity and URL redirects are preserved.',
  },
  {
    question: 'How are project payments and milestone billing structured?',
    answer:
      'We operate on transparent milestone-based agreements: typically a 40% initial deposit upon architectural kickoff, 30% upon approval of intermediate design prototypes and core engineering, and 30% upon final staging approval and domain DNS rollout. Custom enterprise contracts can also be accommodated.',
  },
  {
    question: 'Do you provide post-launch maintenance, security patches, and updates?',
    answer:
      'Absolutely. We offer ongoing maintenance retainers covering security audits, content updates, dependency upgrades, uptime monitoring, and priority technical support to ensure your digital platform remains resilient.',
  },
  {
    question: 'How do we kick off a project with Darex?',
    answer:
      'Simply fill out the project inquiry form below or reach out directly to our lead engineer on WhatsApp (+234 813 794 1486) or email (fatiufaruk7@gmail.com). We will review your requirements and schedule an initial technical discovery session.',
  },
];

export const FaqSection: React.FC<{ onContactClick: () => void }> = ({ onContactClick }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-[#111313] border-t border-[#292E2C] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="text-xs font-mono uppercase tracking-wider text-[#C8FF35] font-semibold mb-3">
            Commonly Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-[#A1A8A5] text-base leading-relaxed">
            Everything you need to know about our engineering standards, delivery process, and working with Darex.
          </p>
        </motion.div>

        {/* Accordion list */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className={`bg-[#171A1A] border rounded-xl overflow-hidden transition-colors duration-200 ${
                  isOpen ? 'border-[#C8FF35]/50' : 'border-[#292E2C] hover:border-[#3E4643]'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] group cursor-pointer"
                >
                  <span
                    className={`text-base font-semibold transition-colors ${
                      isOpen ? 'text-[#C8FF35]' : 'text-white group-hover:text-[#C8FF35]'
                    }`}
                  >
                    {item.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg bg-[#202424] border flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'rotate-180 text-[#080909] bg-[#C8FF35] border-[#C8FF35]'
                        : 'text-[#A1A8A5] border-[#292E2C] group-hover:text-white'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" strokeWidth={1.8} />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-3 text-sm text-[#A1A8A5] leading-relaxed border-t border-[#292E2C]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom prompt */}
        <div className="mt-12 text-center">
          <p className="text-xs text-[#A1A8A5]">
            Have a custom requirement or specialized technical inquiry?
          </p>
          <button
            onClick={onContactClick}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8FF35] hover:underline transition-colors cursor-pointer"
          >
            <span>Ask us directly in the inquiry form</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
        </div>

      </div>
    </section>
  );
};
