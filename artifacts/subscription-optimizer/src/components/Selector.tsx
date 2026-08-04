import React, { useState, useMemo } from 'react';
import { Search, Check, X } from 'lucide-react';
import { CATALOG } from '../lib/data';
import { ServiceIcon } from './ServiceIcon';

interface SelectorProps {
  selectedIds: Set<string>;
  toggleSelection: (id: string) => void;
  isStudent: boolean | null;
}

const CATEGORIES = ['All', 'Streaming', 'Music', 'Cloud Storage', 'Fitness', 'Food Delivery', 'Software'];

export function Selector({ selectedIds, toggleSelection, isStudent }: SelectorProps) {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  // When there's a search query, treat as "All" so results aren't hidden by the active tab
  const effectiveTab = search.trim() ? 'All' : activeTab;

  const filteredCatalog = useMemo(() => {
    return CATALOG.filter(item => {
      // Hide student-tier entries from the selector list regardless of the user's student flag
      if (item.tier?.toLowerCase().includes('student')) return false;

      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                            (item.tier?.toLowerCase().includes(search.toLowerCase()) ?? false);

      if (!matchesSearch) return false;

      if (effectiveTab === 'All') return true;
      return item.category.replace('_', ' ').toLowerCase() === effectiveTab.toLowerCase();
    });
  }, [search, effectiveTab, isStudent]);

  return (
    <section id="selector" className="w-full">
      <div className="mb-8">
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
            {search && (
              <button
                onClick={() => setSearch('')}
                data-testid="button-clear-search"
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-muted-foreground hover:bg-red-50 hover:text-destructive rounded-full cursor-pointer transition-colors"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              data-testid={`button-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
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

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredCatalog.map((item) => {
          const isSelected = selectedIds.has(item.id);
          return (
            <div
              key={item.id}
              onClick={() => toggleSelection(item.id)}
              className={`relative p-5 rounded-[32px] border cursor-pointer transition-colors duration-200 hover:shadow-md flex h-full flex-col justify-between gap-4 ${
                isSelected
                  ? 'border-primary bg-primary/5 shadow-sm'
                  : 'border-border bg-white hover:border-gray-300'
              }`}
              data-testid={`card-${item.id}`}
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-3 items-center">
                  <ServiceIcon name={item.name} logoUrl={item.logoUrl} />
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-foreground">{item.name}</h3>
                      {item.tier?.toLowerCase().includes('student') && (
                        <span className="inline-flex items-center gap-1 bg-sky-100 text-sky-800 text-[11px] font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                          <span>🎓</span>
                          <span>Student</span>
                        </span>
                      )}
                    </div>
                    {item.tier && (
                      <span className="text-xs text-muted-foreground block">{item.tier}</span>
                    )}
                  </div>
                </div>
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isSelected
                      ? 'border-primary bg-primary text-white'
                      : 'border-[1.5px] border-muted-foreground/40 bg-white text-transparent'
                  }`}
                >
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
            </div>
          );
        })}
      </div>
      {search.trim().length > 0 && filteredCatalog.length === 0 && (
        <div className="mt-6 rounded-[32px] border border-border bg-white p-8 text-center">
          <p className="text-lg font-semibold text-foreground">
            The subscrption you are looking for is not avaliable. Try browsing through the categories for other options.
          </p>
        </div>
      )}
    </section>
  );
}
