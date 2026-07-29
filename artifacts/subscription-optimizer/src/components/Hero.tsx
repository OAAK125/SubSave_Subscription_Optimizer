import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  const scrollToSelector = () => {
    document.getElementById('selector')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="max-w-7xl mx-auto px-6 pt-20 pb-32 md:pt-32 md:pb-40 flex flex-col md:flex-row items-center gap-16 relative">
      <div className="flex-1 text-center md:text-left z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight leading-[1.1] mb-6"
        >
          Stop overpaying for subscriptions you already know about.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto md:mx-0"
        >
          Select what you pay for. We'll show you exactly where you're leaving money on the table through bundles and cheaper alternatives.
        </motion.p>
        
        <motion.button 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onClick={scrollToSelector}
          className="bg-primary text-primary-foreground px-8 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg flex items-center justify-center gap-3 mx-auto md:mx-0 group"
        >
          Find my savings <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex-1 w-full max-w-md relative z-0"
      >
        <div className="absolute inset-0 bg-secondary/30 blur-3xl rounded-full transform scale-110 -z-10"></div>
        <div className="bg-white rounded-[40px] p-8 shadow-xl border border-border/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 rounded-bl-[100px] -z-10"></div>
          
          <div className="flex items-center gap-3 mb-6 text-primary">
            <Sparkles className="w-6 h-6" />
            <h3 className="font-bold text-lg">Savings Found</h3>
          </div>
          
          <div className="text-5xl font-extrabold text-primary mb-2">$47.00<span className="text-xl text-muted-foreground font-medium">/mo</span></div>
          <div className="text-muted-foreground mb-8 font-medium">That's $564.00 a year.</div>
          
          <div className="space-y-3">
            <div className="bg-gray-50 rounded-2xl p-4 flex justify-between items-center opacity-80">
              <span className="font-medium text-sm">Apple One Bundle</span>
              <span className="text-primary font-bold text-sm flex items-center gap-1">+ $6.00</span>
            </div>
            <div className="bg-gray-50 rounded-2xl p-4 flex justify-between items-center opacity-80">
              <span className="font-medium text-sm">Netflix (Ad Tier)</span>
              <span className="text-primary font-bold text-sm flex items-center gap-1">+ $15.99</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
