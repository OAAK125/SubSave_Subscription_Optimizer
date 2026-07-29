import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedNumber } from './AnimatedNumber';

interface NavBarProps {
  monthlyTotal: number;
}

export function NavBar({ monthlyTotal }: NavBarProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="font-extrabold text-2xl tracking-tighter text-primary">
          SubSave.
        </div>
        
        <div className={`px-4 py-2 rounded-full font-bold transition-colors ${
          monthlyTotal > 0 
            ? 'bg-primary text-primary-foreground shadow-sm' 
            : 'bg-white text-muted-foreground border border-border'
        }`}>
          <AnimatedNumber value={monthlyTotal} suffix="/mo" />
        </div>
      </div>
    </header>
  );
}
