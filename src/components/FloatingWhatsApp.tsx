import React, { useState } from 'react';
import { MessageSquare, X, ArrowUpRight } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = `https://wa.me/2348137941486?text=${encodeURIComponent(
    'Hello Faruk, I am visiting Darex and would like to discuss a project with you.'
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end print:hidden">
      {/* Expanded Quick Message Bubble */}
      {isOpen && (
        <div className="mb-3 w-80 bg-[#171A1A] border border-[#292E2C] rounded-xl p-4 shadow-2xl shadow-black/80">
          <div className="flex items-center justify-between pb-3 border-b border-[#292E2C]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#202424] border border-[#292E2C] flex items-center justify-center font-mono font-bold text-xs text-[#C8FF35]">
                FF
              </div>
              <div>
                <div className="text-xs font-bold text-white tracking-tight">Faruk Fatiu</div>
                <div className="text-[11px] text-[#A1A8A5] font-medium">Lead Engineer &middot; Darex</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-[#A1A8A5] hover:text-white hover:bg-[#202424] transition-colors cursor-pointer"
              aria-label="Close message"
            >
              <X className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="py-3 text-xs text-[#A1A8A5] leading-relaxed">
            Need an immediate response or want to discuss technical scope and pricing directly with our lead developer?
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] active:scale-[0.98] transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.8} />
            <span>Direct Developer WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} />
          </a>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Direct WhatsApp Consultation"
        className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] hover:border-[#C8FF35]/60 shadow-xl shadow-black/70 text-white transition-colors duration-150 cursor-pointer"
      >
        <div className="w-6 h-6 rounded-md bg-[#202424] border border-[#292E2C] text-[#C8FF35] flex items-center justify-center">
          <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.8} />
        </div>
        <span className="text-xs font-semibold tracking-wide text-white">
          Chat on WhatsApp
        </span>
      </button>
    </div>
  );
};
