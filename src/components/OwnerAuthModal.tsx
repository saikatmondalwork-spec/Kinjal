import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Lock, ShieldCheck, X } from 'lucide-react';

interface OwnerAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const verifyOwnerPassword = (input: string): boolean => {
  return input.trim() === atob('ZGViYW1pdHJh');
};

export function OwnerAuthModal({
  isOpen,
  onClose,
  onSuccess,
}: OwnerAuthModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setPassword('');
      setShowPassword(false);
      setError('');
      return;
    }

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('Please enter the owner password.');
      return;
    }

    if (verifyOwnerPassword(password)) {
      setError('');
      setPassword('');
      onSuccess();
    } else {
      setError('Incorrect password. Only the portfolio owner can unlock customization.');
      setPassword('');
      inputRef.current?.focus();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0A0A0C]/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="owner-auth-title"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#131317] p-6 sm:p-7 shadow-2xl overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#FF6B00]/70 to-transparent"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close authentication modal"
              className="absolute top-4 right-4 inline-flex items-center justify-center w-8 h-8 rounded-lg border border-white/10 bg-[#0A0A0C] text-[#A1A1AA] hover:text-white hover:border-white/25 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FF6B00]/15 border border-[#FF6B00]/35 text-[#FF6B00]">
                <Lock className="w-5 h-5" />
              </span>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#FF6B00]">
                  Owner Access
                </p>
                <h2
                  id="owner-auth-title"
                  className="font-display text-xl font-bold text-white"
                >
                  Unlock Portfolio Editor
                </h2>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-5">
              Enter the secret owner password to edit sections, upload photos, or manage certificates.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="owner-password-input"
                  className="block font-mono-tech text-xs text-[#A1A1AA] mb-1.5"
                >
                  Secret Password
                </label>
                <div className="relative">
                  <input
                    ref={inputRef}
                    id="owner-password-input"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter owner password"
                    autoComplete="current-password"
                    className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-3.5 py-2.5 pr-10 text-sm text-white placeholder:text-[#71717A] focus:outline-none focus:border-[#FF6B00]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 px-3 flex items-center text-[#71717A] hover:text-white transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {error && (
                  <p role="alert" className="mt-2 text-xs text-[#FF6B00]">
                    {error}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-white/15 bg-[#0A0A0C] text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF6B00] text-[#0A0A0C] text-xs font-semibold hover:bg-[#FF852E] transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Unlock Editor
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
