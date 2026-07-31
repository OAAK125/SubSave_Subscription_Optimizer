import React from 'react';
import { scrollToIdStart } from '../lib/scroll';
import { motion } from 'framer-motion';

interface PersonalizationProps {
  isStudent: boolean | null;
  setIsStudent: (val: boolean | null) => void;
}

export function Personalization({ isStudent, setIsStudent }: PersonalizationProps) {
  return (
    <section id="personalization" className="max-w-4xl mx-auto px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="bg-accent rounded-[40px] p-8 md:p-12 text-center"
      >
        {isStudent === null ? (
          <div className="max-w-lg mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-foreground tracking-tight">One quick question to find your best options</h2>
            <div className="text-lg font-medium text-foreground mb-6">Are you currently a student?</div>
            
            <div className="flex justify-center gap-4 mb-6">
              <button 
                onClick={() => {
                  setIsStudent(true);
                  requestAnimationFrame(() => scrollToIdStart('recommendations'));
                }}
                data-testid="button-student-yes"
                className="bg-white text-foreground hover:bg-primary hover:text-white px-8 py-4 rounded-full font-bold text-lg cursor-pointer transition-colors shadow-sm"
              >
                Yes, I am
              </button>
              <button 
                onClick={() => {
                  setIsStudent(false);
                  requestAnimationFrame(() => scrollToIdStart('recommendations'));
                }}
                data-testid="button-student-no"
                className="bg-white text-foreground hover:bg-gray-100 px-8 py-4 rounded-full font-bold text-lg cursor-pointer transition-colors shadow-sm"
              >
                No, I'm not
              </button>
            </div>
            
            <button 
              onClick={() => {
                setIsStudent(false);
                requestAnimationFrame(() => scrollToIdStart('recommendations'));
              }}
              data-testid="button-student-skip"
              className="px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:bg-white/60 hover:text-foreground cursor-pointer transition-colors"
            >
              Skip
            </button>
          </div>
        ) : (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center justify-center gap-2 text-primary font-bold text-lg"
          >
            <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">✓</span>
            {isStudent ? "Student discounts unlocked" : "Personalized for you"}
            
            <button 
              onClick={() => setIsStudent(null)}
              data-testid="button-student-change"
              className="ml-4 px-3 py-1.5 rounded-full text-xs font-medium text-muted-foreground hover:bg-white/60 hover:text-foreground cursor-pointer transition-colors"
            >
              Change
            </button>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
