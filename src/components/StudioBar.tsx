import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  Lock,
  RotateCcw,
  SlidersHorizontal,
  Upload,
  X,
} from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface StudioBarProps {
  data: PortfolioData;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onReset: () => void;
  onImport: (next: PortfolioData) => void;
}

export function StudioBar({
  data,
  isEditMode,
  onToggleEditMode,
  onReset,
  onImport,
}: StudioBarProps) {
  const prefersReducedMotion = useReducedMotion();
  const importInputRef = useRef<HTMLInputElement>(null);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kinjal-charit-portfolio.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        if (typeof reader.result === 'string') {
          const parsed = JSON.parse(reader.result) as PortfolioData;
          if (parsed && parsed.profile && Array.isArray(parsed.projects)) {
            onImport(parsed);
          }
        }
      } catch {
        // Ignore malformed JSON silently
      }
    };
    reader.readAsText(file);
  };

  return (
    <>
      {isEditMode && (
        <div className="fixed bottom-4 right-4 z-40 max-w-[92vw] rounded-xl border border-[#FF6B00]/50 bg-[#131317] px-4 py-3 shadow-2xl flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-semibold text-[#FF6B00] pr-2 border-r border-white/15 whitespace-nowrap">
            Portfolio Editor Active (Auto-Saved)
          </span>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#0A0A0C] border border-white/15 text-xs text-white hover:border-[#FF6B00]/60 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-[#FF6B00]" />
            Export JSON
          </button>

          <input
            ref={importInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportJson}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#0A0A0C] border border-white/15 text-xs text-white hover:border-[#FF6B00]/60 whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5 text-[#FF6B00]" />
            Import JSON
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#0A0A0C] border border-white/15 text-xs text-[#A1A1AA] hover:text-[#FF6B00] whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Placeholders
          </button>

          <button
            type="button"
            onClick={onToggleEditMode}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#FF6B00] text-[#0A0A0C] text-xs font-semibold hover:bg-[#FF852E] whitespace-nowrap"
          >
            <X className="w-3.5 h-3.5" />
            Done
          </button>
        </div>
      )}

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#0A0A0C] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-col items-start">
            <motion.a
              href="https://saikat-ten.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Made by Saikat — Visit portfolio"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -5, 0],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 3.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -8, scale: 1.03 }
              }
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-gradient-to-b from-[#1A1A20] to-[#111115] px-4 py-2.5 text-sm font-display font-semibold tracking-tight text-white shadow-[0_14px_28px_-10px_rgba(255,107,0,0.45)] transition-colors duration-200 hover:border-[#FF6B00] hover:text-[#FF6B00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
            >
              <span>Made by Saikat</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#FF6B00] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#A1A1AA]">
            <a href="#introduction" className="hover:text-white transition-colors">
              Introduction
            </a>
            <a href="#education" className="hover:text-white transition-colors">
              Education
            </a>
            <a href="#certificates" className="hover:text-white transition-colors">
              Certificates
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#beyond-study" className="hover:text-white transition-colors">
              Beyond Study
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
            <button
              type="button"
              onClick={onToggleEditMode}
              className="inline-flex items-center gap-1.5 text-[#FF6B00] hover:text-[#FF852E] transition-colors"
            >
              {isEditMode ? (
                <SlidersHorizontal className="w-3.5 h-3.5" />
              ) : (
                <Lock className="w-3.5 h-3.5" />
              )}
              {isEditMode ? 'Close Editor' : 'Customize Portfolio'}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
