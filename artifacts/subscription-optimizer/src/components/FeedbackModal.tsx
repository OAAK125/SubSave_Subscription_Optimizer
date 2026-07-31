import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';

interface FeedbackModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LIKED_TAGS = [
  'Easy to use',
  'Accurate savings',
  'Clean design',
  'Fast',
  'No login needed',
];

const DISLIKED_TAGS = [
  'Missing services',
  'Needs more detail',
  'Confusing',
  'Too simple',
  'Prices out of date',
];

export function FeedbackModal({ open, onOpenChange }: FeedbackModalProps) {
  const [rating, setRating] = useState<number>(0);
  const [hovered, setHovered] = useState<number>(0);
  const [likedTags, setLikedTags] = useState<Set<string>>(new Set());
  const [dislikedTags, setDislikedTags] = useState<Set<string>>(new Set());
  const [likedText, setLikedText] = useState('');
  const [dislikedText, setDislikedText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleTag = (
    tag: string,
    set: Set<string>,
    setFn: (s: Set<string>) => void
  ) => {
    const next = new Set(set);
    next.has(tag) ? next.delete(tag) : next.add(tag);
    setFn(next);
  };

  const handleSubmit = () => {
    console.log('SubSave feedback:', {
      rating,
      liked: {
        tags: [...likedTags],
        text: likedText,
      },
      disliked: {
        tags: [...dislikedTags],
        text: dislikedText,
      },
    });

    setSubmitted(true);
  };

  const handleClose = (val: boolean) => {
    onOpenChange(val);

    if (!val) {
      setTimeout(() => {
        setRating(0);
        setHovered(0);
        setLikedTags(new Set());
        setDislikedTags(new Set());
        setLikedText('');
        setDislikedText('');
        setSubmitted(false);
      }, 300);
    }
  };

  const canSubmit = rating > 0;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md max-h-[90vh] rounded-[32px] border-border p-0 overflow-visible">
        <div className="flex h-full max-h-[90vh] flex-col overflow-hidden">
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
                <div className="flex-1 min-h-0 overflow-y-auto pr-2 pl-8 pt-8 pb-6 custom-scrollbar">
                  <DialogHeader className="mb-6">
                    <DialogTitle className="text-xl font-bold tracking-tight">
                      How are we doing?
                    </DialogTitle>

                    <DialogDescription className="text-muted-foreground text-sm">
                      Takes 30 seconds. Helps us build something you'll
                      actually use.
                    </DialogDescription>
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

                    <div className="flex flex-wrap gap-2 mb-3">
                      {LIKED_TAGS.map((tag) => (
                        <button
                          key={tag}
                          onClick={() =>
                            toggleTag(tag, likedTags, setLikedTags)
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                            likedTags.has(tag)
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-muted-foreground hover:bg-muted/70'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>

                    <textarea
                      value={likedText}
                      onChange={(e) => setLikedText(e.target.value)}
                      placeholder="Anything else you liked…"
                      rows={2}
                      className="w-full text-sm bg-gray-50 border border-border rounded-2xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-primary/30 text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>

                  {/* Disliked */}
                  <div className="mb-7">
                    <p className="text-sm font-semibold mb-2 text-foreground">
                      What could be better?
                    </p>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {DISLIKED_TAGS.map((tag) => (
                        <button
                          key={tag}
                          onClick={() =>
                            toggleTag(tag, dislikedTags, setDislikedTags)
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                            dislikedTags.has(tag)
                              ? 'bg-destructive/10 text-destructive border border-destructive/20'
                              : 'bg-muted text-muted-foreground hover:bg-muted/70'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>

                    <textarea
                      value={dislikedText}
                      onChange={(e) => setDislikedText(e.target.value)}
                      placeholder="Anything else that could be better…"
                      rows={2}
                      className="w-full text-sm bg-gray-50 border border-border rounded-2xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-primary/30 text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>
                </div>

                {/* Fixed Actions */}
                <div className="flex items-center justify-between border-t border-border bg-background px-8 py-5">
                  <button
                    onClick={() => handleClose(false)}
                    className="px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:bg-white/60 hover:text-foreground cursor-pointer transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleSubmit}
                    disabled={!canSubmit}
                    className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-bold text-sm cursor-pointer hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Submit feedback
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