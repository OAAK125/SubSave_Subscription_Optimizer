import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { NavBar } from './components/NavBar';
import { Hero } from './components/Hero';
import { Selector } from './components/Selector';
import { SelectedPanel } from './components/SelectedPanel';
import { Personalization } from './components/Personalization';
import { Recommendations } from './components/Recommendations';
import { SavingsSummary } from './components/SavingsSummary';
import { GuidesHub } from './components/GuidesHub';
import { Footer } from './components/Footer';

import { CATALOG, BUNDLE_RULES, ALTERNATIVE_RULES } from './lib/data';

function App() {
  // State
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [customPrices, setCustomPrices] = useState<Record<string, number>>({});
  const [isStudent, setIsStudent] = useState<boolean | null>(null);
  const [acceptedRecommendationIds, setAcceptedRecommendationIds] = useState<Set<string>>(new Set());

  // Actions
  const toggleSelection = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        // Also remove any accepted recommendations that depend on this
        setAcceptedRecommendationIds(acc => {
          const newAcc = new Set(acc);
          
          // Remove alternatives targeting this ID
          ALTERNATIVE_RULES.forEach(a => {
            if (a.targetServiceId === id) newAcc.delete(a.id);
          });
          
          // Remove bundles requiring this ID
          BUNDLE_RULES.forEach(b => {
            if (b.requiredServiceIds.includes(id)) newAcc.delete(b.id);
          });
          
          return newAcc;
        });
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const updateCustomPrice = (id: string, price: number) => {
    setCustomPrices(prev => ({ ...prev, [id]: price }));
  };

  const toggleRecommendation = (id: string) => {
    setAcceptedRecommendationIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Derived State Math
  const selectedSubscriptions = CATALOG.filter(s => selectedIds.has(s.id)).map(s => ({
    ...s,
    monthlyPrice: customPrices[s.id] ?? s.monthlyPrice
  }));

  const baseMonthlyTotal = selectedSubscriptions.reduce((sum, s) => sum + s.monthlyPrice, 0);

  const applicableBundles = BUNDLE_RULES.filter(r => r.requiredServiceIds.every(id => selectedIds.has(id)));
  const applicableAlternatives = ALTERNATIVE_RULES.filter(r => 
    selectedIds.has(r.targetServiceId) && 
    (r.requiresPersonalizationFlag === 'student' ? isStudent === true : true)
  );

  const validAcceptedBundles = applicableBundles.filter(b => acceptedRecommendationIds.has(b.id));
  const validAcceptedAlternatives = applicableAlternatives.filter(a => acceptedRecommendationIds.has(a.id));

  let totalSavings = 0;
  const acceptedItems: { id: string, name: string, savings: number }[] = [];

  validAcceptedBundles.forEach(b => {
    const currentCost = b.requiredServiceIds.reduce((sum, id) => {
      const s = CATALOG.find(x => x.id === id);
      return sum + (customPrices[id] ?? s?.monthlyPrice ?? 0);
    }, 0);
    const saving = currentCost - b.bundlePrice;
    if (saving > 0) {
      totalSavings += saving;
      acceptedItems.push({ id: b.id, name: b.bundleName, savings: saving });
    }
  });

  validAcceptedAlternatives.forEach(a => {
    const currentCost = customPrices[a.targetServiceId] ?? CATALOG.find(x => x.id === a.targetServiceId)?.monthlyPrice ?? 0;
    const saving = currentCost - a.alternativePrice;
    if (saving > 0) {
      totalSavings += saving;
      acceptedItems.push({ id: a.id, name: a.alternativeName, savings: saving });
    }
  });

  // Current effective total after savings
  const effectiveMonthlyTotal = Math.max(0, baseMonthlyTotal - totalSavings);

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-primary/20">
      <NavBar monthlyTotal={effectiveMonthlyTotal} />
      
      <main className="flex-1">
        <Hero />
        
        <div className="max-w-[1400px] mx-auto w-full px-6 py-16 md:py-24">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
            <div className="flex-1 min-w-0">
              <Selector
                selectedIds={selectedIds}
                toggleSelection={toggleSelection}
                isStudent={isStudent}
              />
            </div>

            <div className="w-full lg:w-[400px] xl:w-[420px] shrink-0">
              <SelectedPanel
                selectedIds={selectedIds}
                customPrices={customPrices}
                toggleSelection={toggleSelection}
                updateCustomPrice={updateCustomPrice}
              />
            </div>
          </div>
        </div>

        {selectedIds.size > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="border-t border-border mt-12 bg-white"
          >
            <Personalization 
              isStudent={isStudent} 
              setIsStudent={setIsStudent} 
            />
            
            <Recommendations 
              selectedIds={selectedIds}
              customPrices={customPrices}
              isStudent={isStudent}
              acceptedRecommendationIds={acceptedRecommendationIds}
              toggleRecommendation={toggleRecommendation}
            />

            <SavingsSummary 
              acceptedItems={acceptedItems}
              toggleRecommendation={toggleRecommendation}
            />

            <GuidesHub 
              acceptedItems={acceptedItems} 
            />
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
