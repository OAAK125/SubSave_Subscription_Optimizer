import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

interface FeedbackModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FeedbackModal({ open, onOpenChange }: FeedbackModalProps) {
  const [rating, setRating] = useState<number>(0);
  const [hovered, setHovered] = useState<number>(0);
  const [likedText, setLikedText] = useState('');
  const [dislikedText, setDislikedText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (submitting) return;

    setSubmitting(true);

    try {
      const response = await fetch(
        'https://script.google.com/macros/s/AKfycbwvkGh4fHOdEkWYIj7U5uXEbYNGgR5GUq9cMzwCVquu0synEXPwZL4cUxdC3v8ru09f/exec',
        {
          method: 'POST',
          body: new URLSearchParams({
            rating: rating.toString(),
            liked: likedText,
            disliked: dislikedText,
          }),
        }
      );

      const result = await response.text();
      console.log('Google response:', result);

      if (!response.ok) {
        throw new Error('Failed to submit feedback');
      }

      setSubmitted(true);
    } catch (error) {
      console.error(error);
      alert("Couldn't send feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = (val: boolean) => {
    onOpenChange(val);

    if (!val) {
      setTimeout(() => {
        setRating(0);
        setHovered(0);
        setLikedText('');
        setDislikedText('');
        setSubmitted(false);
      }, 300);
    }
  };

  const canSubmit = rating > 0;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        hideCloseButton
        className="w-[min(92vw,32rem)] max-h-[min(90vh,42rem)] rounded-[32px] border-border p-0 overflow-hidden"
      >
        <div className="flex h-full max-h-[min(90vh,42rem)] flex-col overflow-hidden">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-6 px-8"
              >
                <div className="text-5xl mb-4">🙏</div>

                <h3 className="text-xl font-bold mb-2 text-foreground">
                  Thanks for the feedback!
                </h3>

                <p className="text-muted-foreground text-sm mb-6">
                  It helps us make SubSave better.
                </p>

                <button
                  onClick={() => handleClose(false)}
                  className="px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:bg-white/60 hover:text-foreground cursor-pointer transition-colors"
                >
                  Close
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex h-full flex-col overflow-hidden"
              >
                {/* Scrollable Content */}
                <div className="flex-1 min-h-0 overflow-hidden px-6 pt-6 pb-5 sm:px-8 sm:pt-8 sm:pb-6">
                  <DialogHeader className="mb-6 text-left">
                    <DialogTitle className="text-xl font-bold tracking-tight">
                      How are we doing?
                    </DialogTitle>
                  </DialogHeader>

                  {/* Rating */}
                  <div className="mb-6">
                    <p className="text-sm font-semibold mb-3 text-foreground">
                      Overall rating
                    </p>

                    <div
                      className="flex gap-2"
                      onMouseLeave={() => setHovered(0)}
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHovered(star)}
                          className="cursor-pointer transition-transform hover:scale-110 active:scale-95"
                        >
                          <Star
                            className={`w-8 h-8 transition-colors ${
                              star <= (hovered || rating)
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-muted-foreground/30'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Liked */}
                  <div className="mb-5">
                    <p className="text-sm font-semibold mb-2 text-foreground">
                      What did you like?
                    </p>

                    <textarea
                      value={likedText}
                      onChange={(e) => setLikedText(e.target.value)}
                      placeholder="Tell us what stood out to you…"
                      rows={2}
                      className="w-full text-sm bg-gray-50 border border-border rounded-2xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-primary/30 text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>

                  {/* Disliked */}
                  <div className="mb-7">
                    <p className="text-sm font-semibold mb-2 text-foreground">
                      What could be better?
                    </p>

                    <textarea
                      value={dislikedText}
                      onChange={(e) => setDislikedText(e.target.value)}
                      placeholder="Share any ideas for improvement…"
                      rows={2}
                      className="w-full text-sm bg-gray-50 border border-border rounded-2xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-primary/30 text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>
                </div>

                {/* Fixed Actions */}
                <div className="flex items-center gap-3 border-t border-border bg-background px-6 py-4 sm:px-8">
                  <button
                    onClick={() => handleClose(false)}
                    className="flex-1 rounded-full bg-muted px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted/70 cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleSubmit}
                    disabled={!canSubmit || submitting}
                    className="flex-1 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Submitting...' : 'Submit feedback'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}