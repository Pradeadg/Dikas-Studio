import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-short">
      <div className="bg-[#0A0A0A] text-white border border-[#FF3B1F] px-4 py-3 shadow-2xl flex items-center gap-3 text-[12px] font-mono-tech max-w-md">
        <CheckCircle2 className="w-4 h-4 text-[#FF3B1F] shrink-0" />
        <span className="flex-1">{message}</span>
        <button
          onClick={onClose}
          className="text-neutral-400 hover:text-white p-1"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
