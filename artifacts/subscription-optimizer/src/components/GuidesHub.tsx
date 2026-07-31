import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ServiceIcon } from './ServiceIcon';
import { CATALOG, BUNDLE_RULES, ALTERNATIVE_RULES } from '../lib/data';
import { getGuideForServiceId, GuidePlatform } from '../lib/subscription-guides.data';

interface GuidesHubProps {
  acceptedItems: { id: string, name: string }[];
}

const PLATFORM_LABEL: Record<GuidePlatform, string> = {
  ios: 'iOS',
  android: 'Android',
  web: 'Web',
  bank_statement: 'Bank statement',
};

function formatGuideTitle(type: 'find' | 'cancel', platform: GuidePlatform) {
  return type === 'find'
    ? `How to find my plan (${PLATFORM_LABEL[platform]})`
    : `How to cancel (${PLATFORM_LABEL[platform]})`;
}

function AccordionItem({ title, steps, isOpen, onClick }: { title: string, steps: string[], isOpen: boolean, onClick: () => void }) {
  return (
    <div className="border border-border rounded-3xl overflow-hidden bg-white mb-3 shadow-sm">
      <button 
        onClick={onClick}
        className="w-full px-6 py-4 flex justify-between items-center font-bold text-left hover:bg-gray-50 cursor-pointer transition-colors"
      >
        {title}
        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-1 border-t border-border/50">
              <ol className="space-y-4 mt-4">
                {steps.map((step, i) => (
                  <li key={i} className="flex gap-4 items-start">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground text-sm leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function GuidesHub({ acceptedItems }: GuidesHubProps) {
  // Extract unique target services that the user needs to act upon based on accepted recommendations.
  // For an alternative, they need to act on the targetServiceId.
  // For a bundle, they need to act on all requiredServiceIds (to cancel them) and the bundle provider (to sign up).
  const servicesToActOn = new Set<string>();
  
  acceptedItems.forEach(item => {
    const alt = ALTERNATIVE_RULES.find(a => a.id === item.id);
    if (alt) {
      const target = CATALOG.find(s => s.id === alt.targetServiceId);
      if (target) servicesToActOn.add(target.name);
    }
    
    const bundle = BUNDLE_RULES.find(b => b.id === item.id);
    if (bundle) {
      bundle.requiredServiceIds.forEach(id => {
        const s = CATALOG.find(x => x.id === id);
        if (s) servicesToActOn.add(s.name);
      });
    }
  });

  const uniqueServiceNames = Array.from(servicesToActOn);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  if (uniqueServiceNames.length === 0) return null;

  return (
    <section id="guides" className="max-w-4xl mx-auto px-6 py-24">
      <div className="mb-12 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">Ready to make the switch?</h2>
        <p className="text-lg text-muted-foreground">Step-by-step guides for the services you're changing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {uniqueServiceNames.map((serviceName, i) => {
          const service = CATALOG.find((s) => s.name === serviceName);
          const guide = service ? getGuideForServiceId(service.id) : undefined;
          const accordionItems = guide
            ? [
                ...guide.findSteps.map((step) => ({
                  title: formatGuideTitle('find', step.platform),
                  steps: step.steps,
                  key: `${serviceName}-find-${step.platform}`,
                })),
                ...guide.cancelSteps.map((step) => ({
                  title: formatGuideTitle('cancel', step.platform),
                  steps: step.steps,
                  key: `${serviceName}-cancel-${step.platform}`,
                })),
              ]
            : [
                {
                  title: 'How to find my plan',
                  steps: ['Open the service website or app and check your account/subscriptions page.'],
                  key: `${serviceName}-find-fallback`,
                },
                {
                  title: 'How to cancel',
                  steps: ['Use the provider website/app or billing source to cancel the subscription.'],
                  key: `${serviceName}-cancel-fallback`,
                },
              ];

          return (
            <div
              key={serviceName}
              className="bg-gray-50 rounded-[40px] p-6 md:p-8 border border-border"
            >
              <div className="flex items-center gap-4 mb-6">
                <ServiceIcon name={serviceName} logoUrl={service?.logoUrl} />
                <h3 className="text-xl font-bold">{serviceName}</h3>
              </div>

              <div className="space-y-3">
                {accordionItems.map((accordion) => (
                  <AccordionItem
                    key={accordion.key}
                    title={accordion.title}
                    steps={accordion.steps}
                    isOpen={openAccordion === accordion.key}
                    onClick={() => setOpenAccordion(openAccordion === accordion.key ? null : accordion.key)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
