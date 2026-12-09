import React from 'react';
import { motion } from 'motion/react';

const PROFILE_METADATA = [
  { label: 'Name', value: 'Fatiu Faruk Olorundare' },
  { label: 'Discipline', value: 'Computer Science Student' },
  { label: 'Role', value: 'Web Developer' },
  { label: 'Location', value: 'Lagos, Nigeria' },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#111313] border-b border-[#292E2C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Rail: Editorial Index & Factual Metadata */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#C8FF35] mb-2">
                01 &middot; About
              </div>
              <h2 className="text-xl font-semibold text-[#F5F5F5] tracking-tight">
                Personal Background
              </h2>
            </div>

            <dl className="divide-y divide-[#292E2C] border-t border-b border-[#292E2C]">
              {PROFILE_METADATA.map((item) => (
                <div key={item.label} className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5]">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#F5F5F5] text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Editorial Narrative */}
          <div className="lg:col-span-8 space-y-8">
            <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#F5F5F5] tracking-[-0.02em] leading-[1.2] text-balance">
              I am a Computer Science student who enjoys coding, developing websites, and solving real-world problems through technology.
            </h3>

            <div className="space-y-5 text-base sm:text-[17px] text-[#A1A8A5] leading-relaxed">
              <p>
                My interest in web development grew out of curiosity about how digital products work beneath the surface. What started as experimenting with HTML and CSS quickly turned into building complete, responsive websites from the ground up.
              </p>
              <p>
                Through my Computer Science studies and personal projects, I focus on writing clean, structured code and designing interfaces that feel straightforward for everyday users. Whether it is a personal web platform, a restaurant showcase, or a business storefront, I care about clarity, usability, and dependable execution.
              </p>
            </div>

            {/* Unboxed Editorial Principles */}
            <div className="pt-6 border-t border-[#292E2C] grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <div className="text-xs font-mono text-[#C8FF35]">01 / Practical Thinking</div>
                <p className="text-sm text-[#A1A8A5] leading-relaxed">
                  Starting from the actual problem a user or business needs solved, keeping navigation and content structure clear before adding visual detail.
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-mono text-[#C8FF35]">02 / Careful Craft</div>
                <p className="text-sm text-[#A1A8A5] leading-relaxed">
                  Checking spacing, typography, and responsiveness across mobile and desktop screens, then shipping reliably with modern Git and Vercel workflows.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
