import React, { useState } from 'react';
import { MessageSquare, X, ArrowUpRight } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = `https://wa.me/2348137941486?text=${encodeURIComponent(
    'Hello Faruk, I visited your portfolio and would like to discuss a web project.'
  )}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end print:hidden">
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2rem)] max-w-xs bg-[#171A1A] border border-[#292E2C] rounded-md p-4 shadow-2xl shadow-black/80">
          <div className="flex items-center justify-between pb-3 border-b border-[#292E2C]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-sm bg-[#080909] border border-[#292E2C] flex items-center justify-center font-mono font-bold text-xs text-[#C8FF35]">
                FF
              </div>
              <div>
                <div className="text-xs font-semibold text-white tracking-tight">
                  Fatiu Faruk Olorundare
                </div>
                <div className="text-[11px] text-[#A1A8A5]">Web Developer &middot; Clarity</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="min-w-[40px] min-h-[40px] -mr-1.5 flex items-center justify-center rounded-md text-[#A1A8A5] hover:text-white hover:bg-[#202424] transition-colors cursor-pointer"
              aria-label="Close message"
            >
              <X className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="py-3 text-xs text-[#A1A8A5] leading-relaxed">
            Want to chat directly about a website build or collaboration? Send a message on WhatsApp.
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-xs font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.8} />
            <span>Message on WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} />
          </a>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Direct WhatsApp Chat"
        className="group min-h-[44px] min-w-[44px] sm:min-w-0 flex items-center justify-center gap-2 px-0 sm:px-3.5 py-2 rounded-md bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] hover:border-[#C8FF35]/50 shadow-xl shadow-black/70 text-white transition-colors duration-150 cursor-pointer"
      >
        <MessageSquare className="w-4 h-4 text-[#C8FF35]" strokeWidth={1.8} />
        <span className="hidden sm:inline text-xs font-medium tracking-wide text-white">
          WhatsApp
        </span>
      </button>
    </div>
  );
};
