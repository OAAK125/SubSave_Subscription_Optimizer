import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Edit2, Check } from 'lucide-react';
import { CATALOG } from '../lib/data';
import { AnimatedNumber } from './AnimatedNumber';

interface SelectedPanelProps {
  selectedIds: Set<string>;
  customPrices: Record<string, number>;
  toggleSelection: (id: string) => void;
  updateCustomPrice: (id: string, price: number) => void;
}

export function SelectedPanel({ selectedIds, customPrices, toggleSelection, updateCustomPrice }: SelectedPanelProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const selectedItems = CATALOG.filter(item => selectedIds.has(item.id));
  
  const monthlyTotal = selectedItems.reduce((sum, item) => {
    return sum + (customPrices[item.id] ?? item.monthlyPrice);
  }, 0);

  const handleEditStart = (id: string, currentPrice: number) => {
    setEditingId(id);
    setEditValue(currentPrice.toString());
  };

  const handleEditSave = (id: string) => {
    const val = parseFloat(editValue);
    if (!isNaN(val) && val >= 0) {
      updateCustomPrice(id, val);
    }
    setEditingId(null);
  };

  const handleScrollToPersonalization = () => {
    document.getElementById('personalization')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white border border-border rounded-[40px] shadow-lg sticky top-24 z-40 p-6 md:p-8 flex flex-col max-h-[calc(100vh-7rem)]">
      <h3 className="font-bold text-xl mb-6">Your Subscriptions</h3>
      
      <div className="flex-1 overflow-y-auto pr-2 min-h-[150px]">
        {selectedItems.length === 0 ? (
          <div className="h-full flex items-start justify-center text-center text-muted-foreground text-sm pt-2">
            Select subscriptions above to see your total.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <AnimatePresence>
              {selectedItems.map((item) => {
                const price = customPrices[item.id] ?? item.monthlyPrice;
                const isEditing = editingId === item.id;
                
                return (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, height: 0, scale: 0.9 }}
                    animate={{ opacity: 1, height: 'auto', scale: 1 }}
                    exit={{ opacity: 0, height: 0, scale: 0.9 }}
                    className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl group"
                  >
                    <div className="truncate pr-4 flex-1">
                      <div className="font-medium text-sm truncate">{item.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{item.tier}</div>
                    </div>
                    
                    <div className="flex items-center gap-2 shrink-0">
                      {isEditing ? (
                        <div className="flex items-center gap-1 bg-white rounded-full px-2 py-1 border shadow-sm">
                          <span className="text-muted-foreground text-sm pl-1">$</span>
                          <input 
                            type="number" 
                            step="0.01"
                            value={editValue}
                            onChange={e => setEditValue(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleEditSave(item.id)}
                            autoFocus
                            className="w-14 outline-none text-sm font-medium bg-transparent"
                          />
                          <button
                            onClick={() => handleEditSave(item.id)}
                            className="p-1.5 rounded-full text-muted-foreground hover:bg-white/60 hover:text-foreground cursor-pointer transition-colors"
                            aria-label="Save price"
                            data-testid={`button-save-price-${item.id}`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <span className="font-bold text-sm">${price.toFixed(2)}</span>
                          <button 
                            onClick={() => handleEditStart(item.id, price)} 
                            className="p-1.5 text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-colors"
                            aria-label="Edit price"
                            data-testid={`button-edit-price-${item.id}`}
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                      
                      <button 
                        onClick={() => toggleSelection(item.id)}
                        className="p-1.5 text-muted-foreground hover:bg-red-50 hover:text-destructive rounded-full cursor-pointer transition-colors"
                        aria-label="Remove"
                        data-testid={`button-remove-subscription-${item.id}`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      <div className="pt-6 mt-6 border-t border-border">
        <div className="flex justify-between items-end mb-1">
          <span className="text-muted-foreground font-medium">Monthly Total</span>
          <div className="text-3xl font-bold text-primary tracking-tight">
            <AnimatedNumber value={monthlyTotal} />
          </div>
        </div>
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm text-muted-foreground">Yearly equivalent</span>
          <span className="text-sm font-medium text-muted-foreground">
            <AnimatedNumber value={monthlyTotal * 12} />
          </span>
        </div>
        
        <button 
          disabled={selectedItems.length === 0}
          onClick={handleScrollToPersonalization}
          data-testid="button-continue"
          className="w-full bg-primary text-primary-foreground py-4 rounded-full font-bold text-lg hover:bg-primary/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue &rarr;
        </button>
      </div>
    </div>
  );
}
