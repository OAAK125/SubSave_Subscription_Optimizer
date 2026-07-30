import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ServiceIcon } from './ServiceIcon';
import { CATALOG, BUNDLE_RULES, ALTERNATIVE_RULES } from '../lib/data';

interface GuidesHubProps {
  acceptedItems: { id: string, name: string }[];
}

const SPECIFIC_GUIDES: Record<string, { find: string[], cancel: string[] }> = {
  'Netflix': {
    find: [
      "Open netflix.com and sign in.",
      "Click your profile icon in the top right and select 'Account'.",
      "Look under 'Plan Details' to see your current tier.",
      "Compare it with the recommended alternative."
    ],
    cancel: [
      "Go to netflix.com and sign in to your primary profile.",
      "Click your profile icon → Account.",
      "Scroll to 'Membership & Billing' and click the 'Cancel Membership' button.",
      "Click 'Finish Cancellation'. You can keep watching until the end of your billing cycle."
    ]
  },
  'Spotify': {
    find: [
      "Log into spotify.com/account.",
      "Scroll down to 'Your plan'.",
      "You'll see exactly which Premium tier you're on."
    ],
    cancel: [
      "Go to spotify.com/account and log in.",
      "Scroll to 'Your plan' and click 'Change Plan'.",
      "Scroll to the very bottom to find 'Cancel Spotify'.",
      "Click 'Cancel Premium' and confirm."
    ]
  }
};

const GENERIC_GUIDE = {
  find: [
    "Open the service's website or mobile app.",
    "Navigate to your Account, Profile, or Settings area.",
    "Look for a section called 'Subscription', 'Billing', or 'Plan'.",
    "Note your current tier and compare it."
  ],
  cancel: [
    "Log in to your account on the service's website.",
    "Navigate to Account Settings → Membership/Subscription.",
    "Look for a 'Cancel' or 'Change Plan' button.",
    "Follow the confirmation prompts. Access usually continues until the billing period ends."
  ]
};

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
          const guide = SPECIFIC_GUIDES[serviceName] || GENERIC_GUIDE;
          
          return (
            <motion.div 
              key={serviceName}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-50 rounded-[40px] p-6 md:p-8 border border-border"
            >
              <div className="flex items-center gap-4 mb-6">
                <ServiceIcon name={serviceName} />
                <h3 className="text-xl font-bold">{serviceName}</h3>
              </div>

              <div className="space-y-3">
                <AccordionItem 
                  title="How to find my plan" 
                  steps={guide.find} 
                  isOpen={openAccordion === `${serviceName}-find`}
                  onClick={() => setOpenAccordion(openAccordion === `${serviceName}-find` ? null : `${serviceName}-find`)}
                />
                <AccordionItem 
                  title="How to cancel or change" 
                  steps={guide.cancel} 
                  isOpen={openAccordion === `${serviceName}-cancel`}
                  onClick={() => setOpenAccordion(openAccordion === `${serviceName}-cancel` ? null : `${serviceName}-cancel`)}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
