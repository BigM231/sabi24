"use client";

import { useEffect, useRef } from "react";

interface NumberPadProps {
  onInput: (digit: string) => void;
  onDelete: () => void;
  onClear: () => void;
}

export function NumberPad({ onInput, onDelete, onClear }: NumberPadProps) {
  const buttons = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['.', '0', '⌫'],
  ];

  const deleteTimerRef = useRef<NodeJS.Timeout | null>(null);

  const triggerHaptic = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10);
    }
  };

  const handlePointerDown = (btn: string) => {
    triggerHaptic();
    
    if (btn === '⌫') {
      onDelete();
      // Start long-press timber for clear all
      deleteTimerRef.current = setTimeout(() => {
        triggerHaptic();
        triggerHaptic(); // Double vibrate to indicate clear
        onClear();
      }, 800);
    } else {
      onInput(btn);
    }
  };

  const handlePointerUp = () => {
    if (deleteTimerRef.current) {
      clearTimeout(deleteTimerRef.current);
      deleteTimerRef.current = null;
    }
  };

  // Cleanup map
  useEffect(() => {
    return () => {
      if (deleteTimerRef.current) clearTimeout(deleteTimerRef.current);
    };
  }, []);

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-4 px-4 pb-2 w-full max-w-md mx-auto">
      {buttons.flat().map((btn) => (
        <button
          key={btn}
          onPointerDown={() => handlePointerDown(btn)}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`
            h-16 sm:h-20 rounded-2xl text-2xl sm:text-3xl font-semibold
            transition-all active:scale-95 select-none touch-manipulation
            ${btn === '⌫'
              ? 'bg-danger/10 text-danger hover:bg-danger/20'
              : 'bg-bg-secondary text-text-primary hover:bg-bg-tertiary shadow-sm'
            }
          `}
        >
          {btn}
        </button>
      ))}
    </div>
  );
}
