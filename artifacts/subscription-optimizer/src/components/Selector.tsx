import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Check, X } from 'lucide-react';
import { CATALOG } from '../lib/data';
import { ServiceIcon } from './ServiceIcon';

interface SelectorProps {
  selectedIds: Set<string>;
  toggleSelection: (id: string) => void;
}

const CATEGORIES = ['All', 'Streaming', 'Music', 'Cloud Storage', 'Fitness', 'Food Delivery', 'Software'];

export function Selector({ selectedIds, toggleSelection }: SelectorProps) {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  // When there's a search query, treat as "All" so results aren't hidden by the active tab
  const effectiveTab = search.trim() ? 'All' : activeTab;

  const filteredCatalog = useMemo(() => {
    return CATALOG.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                            item.tier.toLowerCase().includes(search.toLowerCase());
      
      if (!matchesSearch) return false;
      
      if (effectiveTab === 'All') return true;
      return item.category.replace('_', ' ').toLowerCase() === effectiveTab.toLowerCase();
    });
  }, [search, effectiveTab]);

  return (
    <section id="selector" className="max-w-6xl mx-auto px-6 py-24">
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-8 text-foreground tracking-tight">What do you currently pay for?</h2>
        
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input 
              type="text"
              placeholder="Search subscriptions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-testid="input-search"
              className="w-full h-14 pl-12 pr-12 rounded-full bg-white border border-border focus:outline-none focus:ring-2 focus:ring-primary shadow-sm text-lg transition-all"
            />
            <AnimatePresence>
              {search && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => setSearch('')}
                  data-testid="button-clear-search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-border transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              data-testid={`button-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === cat 
                ? 'bg-primary text-primary-foreground shadow-md' 
                : 'bg-white text-muted-foreground hover:bg-gray-50 border border-border'
              } cursor-pointer`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <AnimatePresence>
          {filteredCatalog.map((item, i) => {
            const isSelected = selectedIds.has(item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i % 10 * 0.05 }}
                onClick={() => toggleSelection(item.id)}
                className={`relative p-5 rounded-[32px] border cursor-pointer transition-all duration-300 hover:shadow-md flex flex-col gap-4 ${
                  isSelected 
                    ? 'border-primary bg-primary/5 shadow-sm' 
                    : 'border-border bg-white hover:border-gray-300'
                }`}
                data-testid={`card-${item.id}`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex gap-3 items-center">
                    <ServiceIcon name={item.name} />
                    <div>
                      <h3 className="font-bold text-foreground">{item.name}</h3>
                      <span className="text-xs text-muted-foreground block">{item.tier}</span>
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-primary text-white' : 'border-2 border-muted'
                  }`}>
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </div>
                </div>
                
                <div className="mt-auto pt-2">
                  <div className="text-lg font-bold text-foreground">
                    ${item.monthlyPrice.toFixed(2)}<span className="text-sm font-medium text-muted-foreground">/mo</span>
                  </div>
                  {item.yearlyPrice && (
                    <div className="text-xs text-muted-foreground mt-0.5">
                      or ${item.yearlyPrice.toFixed(2)}/yr
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
