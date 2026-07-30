import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  CATALOG,
  BUNDLE_RULES,
  ALTERNATIVE_RULES,
  BundleRule,
  AlternativeRule,
} from "../lib/data";

function scrollToGuides() {
  document
    .getElementById("guides")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

interface RecommendationsProps {
  selectedIds: Set<string>;
  customPrices: Record<string, number>;
  isStudent: boolean | null;
  acceptedRecommendationIds: Set<string>;
  toggleRecommendation: (id: string) => void;
}

export function Recommendations({
  selectedIds,
  customPrices,
  isStudent,
  acceptedRecommendationIds,
  toggleRecommendation,
}: RecommendationsProps) {
  // Find applicable bundles
  const applicableBundles = BUNDLE_RULES.filter((r) =>
    r.requiredServiceIds.every((id) => selectedIds.has(id)),
  );

  // Find applicable alternatives
  const applicableAlternatives = ALTERNATIVE_RULES.filter((r) => {
    if (!selectedIds.has(r.targetServiceId)) return false;
    if (r.requiresPersonalizationFlag === "student" && isStudent !== true)
      return false;

    // Don't recommend alternative if the current custom price is already equal or lower
    const currentPrice =
      customPrices[r.targetServiceId] ??
      CATALOG.find((s) => s.id === r.targetServiceId)?.monthlyPrice ??
      0;
    if (currentPrice <= r.alternativePrice) return false;

    return true;
  });

  const getBundleSavings = (b: BundleRule) => {
    const currentCost = b.requiredServiceIds.reduce((sum, id) => {
      const s = CATALOG.find((x) => x.id === id);
      return sum + (customPrices[id] ?? s?.monthlyPrice ?? 0);
    }, 0);
    return currentCost - b.bundlePrice;
  };

  const getAlternativeSavings = (a: AlternativeRule) => {
    const currentPrice =
      customPrices[a.targetServiceId] ??
      CATALOG.find((s) => s.id === a.targetServiceId)?.monthlyPrice ??
      0;
    return currentPrice - a.alternativePrice;
  };

  // Sort by biggest savings
  const sortedBundles = [...applicableBundles].sort(
    (a, b) => getBundleSavings(b) - getBundleSavings(a),
  );
  const sortedAlternatives = [...applicableAlternatives].sort(
    (a, b) => getAlternativeSavings(b) - getAlternativeSavings(a),
  );

  const hasRecommendations =
    sortedBundles.length > 0 || sortedAlternatives.length > 0;

  if (selectedIds.size === 0) return null;

  return (
    <section className="max-w-5xl mx-auto px-6 py-24">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">
          Here's where you're leaving money on the table
        </h2>
        <p className="text-lg text-muted-foreground">
          Accept recommendations below to see your potential savings stack up.
        </p>
      </div>

      {!hasRecommendations ? (
        <div className="bg-secondary/20 rounded-[40px] p-12 text-center border border-secondary/30">
          <div className="text-5xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold mb-2">You're already optimized.</h3>
          <p className="text-muted-foreground">
            Based on your selections, you're on the best available plans. Nice
            work.
          </p>
        </div>
      ) : (
        <div className="space-y-16">
          {sortedBundles.length > 0 && (
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">
                  1
                </span>
                Bundle Opportunities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sortedBundles.map((bundle, i) => {
                  const savings = getBundleSavings(bundle);
                  if (savings <= 0) return null; // Edge case if they entered custom prices way lower
                  const isAccepted = acceptedRecommendationIds.has(bundle.id);

                  return (
                    <motion.div
                      key={bundle.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className={`rounded-[32px] p-6 border transition-all duration-300 ${
                        isAccepted
                          ? "bg-secondary/20 border-secondary"
                          : "bg-white border-border shadow-sm hover:shadow-md"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="pr-4">
                          <h4 className="font-bold text-lg mb-1">
                            {bundle.bundleName}
                          </h4>
                        </div>
                        <div className="bg-primary/10 text-primary font-bold px-3 py-1.5 rounded-full text-sm whitespace-nowrap">
                           Save ${savings.toFixed(2)}/month
                        </div>
                      </div>

                       <p className="text-sm text-muted-foreground mb-6 bg-gray-50 p-3 rounded-2xl flex-1 border">
                         <span className="font-semibold block mb-1">
                           Combines:
                         </span>
                         {bundle.requiredServiceIds
                           .map(
                             (id) => CATALOG.find((s) => s.id === id)?.name,
                           )
                           .join(", ")}
                       </p>

                      <div className="flex items-center justify-between mb-6 text-sm">
                        <div className="text-muted-foreground">
                          Currently paying{" "}
                          <span className="line-through block text-foreground opacity-50">
                            ${(bundle.bundlePrice + savings).toFixed(2)}
                          </span>
                        </div>
                        <div className="text-right">
                          Bundle price{" "}
                          <span className="font-bold block text-lg text-foreground">
                            ${bundle.bundlePrice.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {isAccepted ? (
                        <div className="flex flex-col gap-2">
                           <button
                             type="button"
                             onClick={() => toggleRecommendation(bundle.id)}
                             data-testid={`button-accepted-${bundle.id}`}
                             className="self-center px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:bg-white/60 hover:text-foreground cursor-pointer transition-colors"
                           >
                             Undo
                           </button>
                          <button
                            onClick={scrollToGuides}
                            data-testid={`button-guide-${bundle.id}`}
                             className="w-full py-3 rounded-full bg-primary text-white font-bold flex items-center justify-center gap-2 hover:bg-primary/90 cursor-pointer transition-colors"
                          >
                            See how to switch <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => toggleRecommendation(bundle.id)}
                          data-testid={`button-accept-${bundle.id}`}
                           className="w-full py-3.5 rounded-full font-bold bg-primary text-white hover:bg-primary/90 cursor-pointer transition-colors"
                        >
                          Accept Bundle
                        </button>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {sortedAlternatives.length > 0 && (
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">
                  {sortedBundles.length > 0 ? "2" : "1"}
                </span>
                Cheaper Alternatives
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedAlternatives.map((alt, i) => {
                  const savings = getAlternativeSavings(alt);
                  const isAccepted = acceptedRecommendationIds.has(alt.id);
                  const targetName = CATALOG.find(
                    (s) => s.id === alt.targetServiceId,
                  )?.name;

                  return (
                    <motion.div
                      key={alt.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className={`flex flex-col rounded-[32px] p-6 border transition-all duration-300 ${
                        isAccepted
                          ? "bg-secondary/20 border-secondary"
                          : "bg-white border-border shadow-sm hover:shadow-md"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="text-sm font-medium text-muted-foreground">
                          Instead of {targetName}
                        </div>
                        {alt.requiresPersonalizationFlag === "student" && (
                          <span className="bg-accent text-accent-foreground text-xs font-bold px-2.5 py-1 rounded-full">
                            🎓 Student
                          </span>
                        )}
                      </div>

                      <h4 className="font-bold text-xl mb-2">
                        {alt.alternativeName}
                      </h4>

                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-3xl font-extrabold text-primary">
                          ${alt.alternativePrice.toFixed(2)}
                        </span>
                        <span className="text-sm font-medium text-muted-foreground">
                          /mo
                        </span>
                      </div>

                      <p className="text-sm text-muted-foreground mb-6 bg-gray-50 p-3 rounded-2xl flex-1 border">
                        <span className="font-semibold block mb-1">
                          Tradeoff:
                        </span>
                        {alt.tradeoffNote}
                      </p>

                      {isAccepted ? (
                        <div className="flex flex-col gap-2 mt-auto">
                           <button
                             type="button"
                             onClick={() => toggleRecommendation(alt.id)}
                             data-testid={`button-accepted-${alt.id}`}
                             className="self-center px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:bg-white/60 hover:text-foreground cursor-pointer transition-colors"
                           >
                             Undo
                           </button>
                          <button
                            onClick={scrollToGuides}
                            data-testid={`button-guide-${alt.id}`}
                             className="w-full py-2.5 rounded-full bg-primary text-white font-bold flex items-center justify-center gap-2 hover:bg-primary/90 cursor-pointer transition-colors text-sm"
                          >
                            See how to switch <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-4 mt-auto">
                           <div className="flex-1">
                             <span className="inline-flex bg-primary/10 text-primary font-bold px-3 py-1.5 rounded-full text-sm whitespace-nowrap">
                               Save ${savings.toFixed(2)}/month
                             </span>
                          </div>
                          <button
                            onClick={() => toggleRecommendation(alt.id)}
                            data-testid={`button-accept-${alt.id}`}
                             className="px-6 py-2.5 rounded-full font-bold bg-primary text-white hover:bg-primary/90 cursor-pointer transition-colors shrink-0"
                          >
                            Accept
                          </button>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
