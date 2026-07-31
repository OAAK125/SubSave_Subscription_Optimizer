import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SiNetflix, SiSpotify, SiApple, SiNotion, SiYoutube, SiDropbox, SiTidal, SiDoordash } from 'react-icons/si';

const floatingCards = [
  { label: 'Netflix Switch', saving: '-$15.99/mo', color: 'bg-red-50 border-red-100', pos: 'top-0 left-0 md:-left-40 lg:-left-52', rotate: '-rotate-6' },
  { label: 'Disney Bundle', saving: '-$5.99/mo',  color: 'bg-blue-50 border-blue-100', pos: 'top-0 right-0 md:-right-40 lg:-right-52',  rotate: 'rotate-6'  },
  { label: 'Spotify Student', saving: '-$6.00/mo', color: 'bg-green-50 border-green-100', pos: 'bottom-0 left-4 md:-left-48 lg:-left-56', rotate: '-rotate-3' },
  { label: 'Apple One',      saving: '-$6.04/mo',  color: 'bg-purple-50 border-purple-100', pos: 'bottom-0 right-4 md:-right-48 lg:-right-56', rotate: 'rotate-3'  },
];

const brands = [
  { Icon: SiSpotify,  name: 'Spotify'   },
  { Icon: SiNetflix,  name: 'Netflix'   },
  { Icon: SiApple,    name: 'Apple TV+' },
  { Icon: SiYoutube,  name: 'YouTube'   },
  { Icon: SiDropbox,  name: 'Dropbox'   },
  { Icon: SiTidal,    name: 'Tidal'     },
  { Icon: SiDoordash, name: 'DoorDash'  },
  { Icon: SiNotion,   name: 'Notion'    },
];

export function Hero() {
  const scrollToSelector = () => {
    document.getElementById('selector')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden min-h-[calc(100svh-5rem)] flex flex-col justify-center">
      {/* Soft radial glow behind content */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center -z-10">
        <div className="w-[700px] h-[400px] rounded-full bg-secondary/25 blur-[120px]" />
      </div>

      {/* ── Central content — compact block, vertically centered in the viewport ── */}
      <div className="relative max-w-3xl mx-auto px-6 text-center z-10 w-full py-8">

        {/* Floating cards — hug the headline, not the viewport corners */}
        {floatingCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 + i * 0.12 }}
            className={`absolute ${card.pos} ${card.rotate} hidden md:block`}
          >
            <div className={`${card.color} border rounded-2xl px-4 py-3 shadow-md backdrop-blur-sm w-44`}>
              <p className="text-xs text-muted-foreground font-medium mb-1">{card.label}</p>
              <p className="text-lg font-extrabold text-foreground">{card.saving}</p>
              <p className="text-xs text-muted-foreground mt-0.5">per month saved</p>
            </div>
          </motion.div>
        ))}

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6"
        >
          <span className="text-foreground">Find cheaper subscriptions. </span>
          <span className="text-primary">No bank login required.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed"
        >
          Pick what you already pay for and compare them against cheaper plans, bundles, and alternatives. See what you could be saving.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center"
        >
          <button
            onClick={scrollToSelector}
            data-testid="button-find-savings"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-base flex items-center gap-2 cursor-pointer transition-colors duration-200 hover:bg-primary/80"
          >
            Find my savings <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>

      {/* ── Brand logo strip — original spacing below the CTA block ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-20 border-t border-border bg-white/60 backdrop-blur-sm py-6"
      >
        <p className="text-center text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-5">
          40+ services covered
        </p>
        <div className="flex items-center justify-center flex-wrap gap-x-10 gap-y-4 max-w-3xl mx-auto px-6">
          {brands.map(({ Icon, name }) => (
            <div key={name} className="flex items-center gap-2 text-muted-foreground/70 hover:text-foreground transition-colors">
              <Icon className="w-5 h-5" />
              <span className="text-sm font-semibold">{name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
