import React, { useState } from 'react';
import { FeedbackModal } from './FeedbackModal';

export function Footer() {
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  return (
    <>
      <footer className="border-t border-border bg-white py-12 mt-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div>
            <div className="font-extrabold text-2xl tracking-tighter text-primary mb-2">
              SubSave.
            </div>
            <div className="text-muted-foreground font-medium">Smart savings, zero bank linking.</div>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-3">
            <div className="flex items-center gap-4 text-sm font-bold text-foreground">
              <button className="hover:text-primary transition-colors cursor-pointer">Privacy</button>
              <button className="hover:text-primary transition-colors cursor-pointer">Terms</button>
              <button
                onClick={() => setFeedbackOpen(true)}
                data-testid="button-give-feedback"
                className="bg-primary text-primary-foreground px-4 py-2 rounded-full font-bold text-xs cursor-pointer hover:bg-primary/90 transition-colors"
              >
                Give feedback
              </button>
            </div>
            <div className="text-xs text-muted-foreground">
              No bank connections. No data stored. Session-only.
            </div>
          </div>
        </div>
      </footer>

      <FeedbackModal open={feedbackOpen} onOpenChange={setFeedbackOpen} />
    </>
  );
}
