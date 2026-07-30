import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedNumber } from './AnimatedNumber';

interface SavingsSummaryProps {
  acceptedItems: { id: string, name: string, savings: number }[];
  toggleRecommendation: (id: string) => void;
}

export function SavingsSummary({ acceptedItems, toggleRecommendation }: SavingsSummaryProps) {
  const totalSavingsMonthly = acceptedItems.reduce((sum, item) => sum + item.savings, 0);
  const totalSavingsYearly = totalSavingsMonthly * 12;
  const hasSavings = totalSavingsMonthly > 0;
  
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (totalSavingsMonthly > 0 && !showConfetti) {
      setShowConfetti(true);
      timer = setTimeout(() => setShowConfetti(false), 3000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [totalSavingsMonthly, showConfetti]);

  return (
    <section className="bg-foreground text-white py-32 relative overflow-hidden">
      {/* Confetti particles */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-3 h-3 rounded-full ${['bg-secondary', 'bg-primary', 'bg-accent', 'bg-white'][i % 4]}`}
              initial={{ 
                x: '50vw', 
                y: '100vh', 
                scale: 0,
                opacity: 1
              }}
              animate={{ 
                x: `${Math.random() * 100}vw`, 
                y: `${Math.random() * 100}vh`, 
                scale: [0, 1.5, 1],
                opacity: [1, 1, 0],
                rotate: Math.random() * 360
              }}
              transition={{ duration: 2 + Math.random() * 2, ease: "easeOut" }}
            />
          ))}
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 text-center relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-xl md:text-2xl font-medium text-gray-400 mb-6 tracking-wide uppercase">
            You could save
          </div>
          
          <div className={`text-6xl md:text-[120px] font-extrabold leading-none mb-6 transition-colors duration-500 ${
            hasSavings ? 'text-secondary' : 'text-gray-700'
          }`}>
            <AnimatedNumber value={totalSavingsMonthly} />
            <span className="text-3xl md:text-5xl text-gray-500 font-medium ml-2">/mo</span>
          </div>
          
          <div className="text-2xl md:text-4xl text-gray-400 font-medium mb-16">
            That's <span className="text-white"><AnimatedNumber value={totalSavingsYearly} />/yr</span>
          </div>

          {!hasSavings ? (
            <p className="text-gray-500 text-lg">Accept a recommendation above to start saving.</p>
          ) : (
            <div className="bg-white/10 backdrop-blur-sm rounded-[40px] p-8 max-w-2xl mx-auto border border-white/10">
              <h4 className="font-bold text-lg mb-6 text-left">Accepted Changes:</h4>
              <div className="flex flex-wrap gap-3">
                <AnimatePresence>
                  {acceptedItems.map(item => (
                    <motion.div 
                      key={item.id}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className="bg-white/10 rounded-full px-4 py-2 flex items-center gap-3 border border-white/10"
                    >
                      <span className="font-medium text-sm">{item.name}</span>
                      <span className="text-secondary font-bold text-sm">${item.savings.toFixed(2)}</span>
                      <button 
                        onClick={() => toggleRecommendation(item.id)}
                         className="px-3 py-1.5 rounded-full text-xs font-medium text-muted-foreground hover:bg-white/60 hover:text-foreground cursor-pointer transition-colors ml-1"
                         data-testid={`button-undo-savings-${item.id}`}
                      >
                        Undo
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
