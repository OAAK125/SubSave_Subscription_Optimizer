# Product Requirements Document
## Subscription Cost Optimizer — v1 (MVP)

**Status:** Draft for AI-assisted design & build · Phases 0–2 locked, Phase 3 (flow) in progress
**Owner:** Telementixs
**Purpose of this doc:** A single build-ready spec an AI design/dev tool (or a human engineer) can work from directly — problem, users, scope, data model, flow, and visual system in one place.

---

## 1. Problem Statement `[PM Portfolio Asset]`

> **WHEN** I've picked out the subscriptions I pay for but have no easy way to know if I can get things cheaper,
> **I WANT** a tool that compares my selections against known cheaper options and shows me where I can switch,
> **SO I CAN** stop overpaying for subscriptions that have a better-priced equivalent.

**Core insight:** People don't wake up wanting a subscription tracker — they wake up mildly annoyed that their bank statement has line items they can't fully account for. The job isn't discovery-at-scale; it's turning a known list of subscriptions into a clear "here's what's cheaper, and here's exactly how much you'd save."

**Deliberate constraint:** No bank linking. The tool never connects to accounts or auto-detects charges — the user selects what they pay for, and the tool does the comparison work. This is a differentiator, not a limitation (see §9).

### Business Statement
v1 is a free, manual-entry, one-time optimization tool. It has no inherent reason for a user to return. The bet is that solving this *one* interaction extremely well — accurate comparisons, no login wall — builds the trust needed to justify a v2: price-hike alerts, subscription history, and eventually account-based retention features. v1 is trust-building infrastructure, not the monetization play itself.

### North Star Metric
**Savings accepted per session** — the $ value of recommendations a user actually clicks "Accept" on.

Supporting metrics:
- % of users who accept at least one recommendation
- Avg. recommendations shown vs. accepted (signal for recommendation quality/relevance, not just volume)

---

## 2. Users `[PM Portfolio Asset]`

Two personas anchor design decisions. Every screen should work for both.

| | **Jordan — the Overwhelmed Streamer** | **Alex — the Frugal Optimizer** |
|---|---|---|
| Relationship to subscriptions | "It's a black hole, to be completely frank." Underestimates spend, has abandoned a cancellation attempt mid-way (Paramount+, forgot which platform they'd signed up through) | Tracks spend to the cent in a personal spreadsheet, reconciles monthly against the card statement |
| What they need from this tool | Low friction, a big legible number, a direct path to action — otherwise "I'll do that this weekend" becomes never | **Price accuracy above all.** Will act on a recommendation "100% of the time" but only if the math and fine print (ads, stream caps, resolution limits) hold up |
| Design implication | Minimize steps between "select" and "insight." Guides need to be dead simple, not just present. | Every number needs to look verifiable. Never round or hand-wave a total. Show the "why" behind a recommendation, not just the number. |

*(A third informal interview subject, Taylor — the Skeptical Minimalist — represents the low-subscription-count user who may see little value from the tool; useful as a "who this isn't primarily for" reference, not a primary design target.)*

**Known open item `[ASSUMPTION — carry forward]`:** the primary research quotes above skew toward *discovery/cancellation* pain ("I forgot I had it," "I couldn't find the cancel button") rather than *optimization* pain ("I didn't know a cheaper plan existed"). The locked problem statement is squarely about optimization. This is a framing gap worth a one-paragraph callout in the case study rather than silently smoothing over — options are: add a pivot-rationale note, run 2–3 targeted follow-up interviews on switching behavior specifically, or proceed as-is and flag it as a self-identified case-study weakness. Not yet decided — flag for discussion before Phase 6 packaging.

---

## 3. Competitive Positioning `[PM Portfolio Asset]`

| | Rocket Money | Bobby | Capital One Sub. Manager | **This product** |
|---|---|---|---|---|
| Discovery | Bank-linked, automatic | Manual entry | Bank-linked (Capital One only) | Manual entry |
| Bundle/alternative recommendations | ❌ (budgeting insights only) | ❌ | ❌ | ✅ — **the white space** |
| Cancellation help | ✅ (paid tier, does it for you) | ❌ | ✅ (in-app, merchant-dependent) | Guides only, no automation |
| Requires account/bank credentials | ✅ | ❌ | ✅ | ❌ |

**The takeaway:** nobody in this set does bundle-vs-alternative comparison shopping. That's the actual strategic bet, not just "a cleaner Bobby."

---

## 4. MVP Scope — MoSCoW `[PM Portfolio Asset]`

**9 Musts, 0 Shoulds.** Personalization Prompt and Undo on Accept were both elevated from Should → Must — a decision worth naming explicitly in the case study, since a zero-Should MVP is an unusual and defensible call, not a default.

| Priority | Feature |
|---|---|
| Must | Subscription selector — search-and-click, catalog by category |
| Must | Each catalog entry stores monthly *and* yearly price where offered |
| Must | Custom edit entry for anything in the catalog |
| Must | Monthly Total + Yearly Total, always visible |
| Must | Bundle Recommendations |
| Must | Alternative Recommendations |
| Must | Personalization prompt (e.g. student status) — session-only, no login |
| Must | Savings Summary with accept-to-apply (the **signature interaction**) |
| Must | Undo on Accept |
| Must | Guides — find + cancel, per platform |
| Won't (v1) | Companion app (alerts, history, trends, saved history) — implies accounts |
| Won't (v1) | Exportable/shareable summary (PDF/image) |
| Won't (v1) | Real-time price scraping |
| Won't (v1) | Multi-country support |

**Why manual, not bank-linked** `[Callout — pre-empt the obvious interviewer question]`: bank linking adds infra, credential risk, and a discovery problem that competitors already solve. It also undercuts the "no login wall" positioning that lets this tool be used in one sitting with zero commitment. The trade is: this tool asks the user for information they usually already know (see Alex's persona) in exchange for zero setup friction and zero data custody risk.

**Why one country** `[Callout]`: US-only is what lets the catalog stay one clean, hand-verified dataset instead of a currency- and provider-fragmented one. It proves the recommendation logic generalizes before the catalog scales — "validated then scaled," not an afterthought.

---

## 5. Data Model `[Execution Asset — draft, reconcile with canonical schema]`

The following reflects the three-interface shape already scoped to cover all 9 Musts (`SubscriptionEntry`, `BundleRule`, `AlternativeRule`). Reproduced here as a working draft for the AI build tool — confirm against the canonical file before treating as final, since the exact field list wasn't in the source documents for this doc.

```typescript
interface SubscriptionEntry {
  id: string;
  name: string;
  category: 'streaming' | 'music' | 'cloud_storage' | 'fitness' | 'food_delivery' | 'software';
  monthlyPrice: number;
  yearlyPrice?: number;        // omitted if provider has no annual plan
  isCustom: boolean;           // true if user-added/edited, not from catalog
  tier?: string;               // e.g. "ad-supported", "premium", "student"
}

interface BundleRule {
  id: string;
  requiredServiceIds: string[];   // all must be selected to trigger
  bundleName: string;             // e.g. "Disney Bundle (Duo Basic)"
  bundlePrice: number;             // monthly
  bundlePriceYearly?: number;
}

interface AlternativeRule {
  id: string;
  targetServiceId: string;        // the subscription this rule applies to
  alternativeName: string;        // cheaper tier or competing service
  alternativePrice: number;
  requiresPersonalizationFlag?: 'student' | null;  // null = shown to everyone
  tradeoffNote?: string;          // e.g. "ad-supported", "1080p cap" — surfaces Alex's fine-print concern directly in the UI
}
```

**Dataset scope:** ~40 hand-curated subscriptions (name, category, monthly + yearly price) plus a rules table for bundles/alternatives. This dataset *is* the product's core IP — both recommendation engines are only as good as this table, and it will need a refresh process post-launch to avoid going stale.

---

## 6. Core User Flow `[ASSUMPTION — draft pending Phase 3 sign-off]`

Not yet locked. Included here so the AI build tool has a working shape to design against; treat as changeable until Phase 3 is confirmed.

1. **Landing → Selector.** Search-and-click grid, grouped by category. Each result shows monthly + yearly price where available.
2. **Selected list.** Editable price per entry (covers plan-tier mismatches) → Monthly/Yearly Total update live, always on screen.
3. **Personalization prompt.** One or two optional questions (e.g. student status), shown once, skippable. Feeds directly into which Alternative Recommendations surface.
4. **Insights screen.** Bundle + Alternative Recommendation cards (including personalized ones), each with Accept (reversible via Undo).
5. **Savings Summary.** Starts at zero, updates in real time as recommendations are accepted. This is the screen the case-study GIF should be built around.
6. **Guides hub.** "Find" and "cancel" tracks per platform, linked contextually — an Alternative card suggesting a drop should link straight to that service's cancel guide.

---

## 7. Non-Functional Requirements `[Execution Asset]`

- No backend, no auth, no persistence — static frontend only (deployable to Vercel/Netlify/GitHub Pages)
- Personalization answers are session-only (in-memory state), never stored
- No bank/card linking of any kind
- Single-country (US) catalog and pricing for v1
- Recommended stack: React + TypeScript + Tailwind CSS

---

## 8. Design System `[Execution Asset]`

### 8.1 Brand tokens

| Token | Hex | Role |
|---|---|---|
| `color-primary` | `#005E4B` | Primary actions, active states, positive savings figures, headers |
| `color-secondary` | `#C8E295` | Secondary surfaces, "accepted" state highlight, success accents |
| `color-accent` | `#CEE1F9` | Informational tags, personalization prompt surface, callout backgrounds |
| `color-neutral-900` | `#10231C` | Body text (dark, green-tinted to sit with the palette rather than a flat black) |
| `color-neutral-500` | `#5E6B65` | Secondary/muted text, captions |
| `color-neutral-100` | `#F6F8F4` | Page background (warm off-white, not stark white) |
| `color-border` | `#E1E7DC` | Dividers, input borders, card outlines |
| `color-danger` | `#C0453A` | Reserved — only if a genuine error state is needed (not for "money lost" framing, which should stay in `neutral`/`primary`, not red — see note below) |

**Contrast note:** `#005E4B` on `#F6F8F4`/white passes for body text and buttons. `#C8E295` and `#CEE1F9` are too light for text at small sizes — use them as fills/tags/backgrounds with `neutral-900` text on top, never as text color themselves.

**Tone note on "money lost" framing:** per the roadmap's own guidance, this should read as motivating, not shaming. Recommend *not* reaching for red/danger colors on unused-subscription callouts — keep those in the primary/neutral palette so the tool reads as a helpful audit, not a scolding.

### 8.2 Typography

**Font:** Manrope (Google Fonts), weights 400/500/700/800 loaded.

| Role | Size / Line-height | Weight |
|---|---|---|
| Display (Savings Summary hero number) | 48–64px / 1.05 | 800 |
| H1 (page/section titles) | 32px / 1.2 | 700 |
| H2 (card titles) | 20px / 1.3 | 700 |
| Body | 16px / 1.5 | 400 |
| Body — emphasis (prices, totals inline) | 16px / 1.5 | 600 |
| Caption / guide steps | 13px / 1.4 | 500 |

Manrope is geometric and even-weighted at 400–500 but gains real character at 700–800 — reserve 800 for the one number that matters most per screen (the Savings Summary figure), so it doesn't get diluted by overuse elsewhere.

### 8.3 Shape & spacing

- **Border radius: 50px**, applied consistently across buttons, inputs, cards, and modals.
  - Implementation note for the build: on components shorter than ~100px tall (buttons, input fields, category chips, the "Accept" pill), a 50px radius will render as a full stadium/pill shape — that's expected and desirable here, not a bug.
  - On taller containers (recommendation cards, the Savings Summary panel), 50px produces softened, rounded-corner "bubble" cards rather than a pill. Keep corner radius uniform across the whole system rather than scaling it down for larger elements — that consistency is the signature of this design system.
- **Spacing scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48px. Cards and section padding should default to 24–32px given the generous corner rounding — tight padding against a 50px radius looks cramped.
- **Buttons:** full-pill shape (`border-radius: 50px` at typical 44–52px height), primary color fill for "Accept," neutral outline for "Undo" so undo never visually competes with the primary action.

### 8.4 Signature element

The **Savings Summary** is the one moment the tool proves its value instead of describing it — it should be the single place the design "spends its boldness" (largest type, only use of the 800-weight display size, the one element that visibly animates when a number changes). Everything else — selector grid, guide pages — should stay calm and quiet by comparison so the Savings Summary reads as the payoff, not just another card.

### 8.5 Accessibility floor

- Visible keyboard focus state on all interactive elements (selector items, Accept/Undo buttons, guide links)
- Respect `prefers-reduced-motion` for the Savings Summary's number-change animation — provide an instant-update fallback
- Maintain 4.5:1 text contrast minimum; verify `color-primary` on `color-secondary`/`color-accent` combinations specifically, since those are the most likely accidental text-on-tint pairings

---

## 9. Success Criteria for MVP

- All 9 Must-have features functional end-to-end on a deployed static build
- A user can go from landing to Insights without external help (target: validate via 3–5 person usability test, per Phase 5)
- Accepting a recommendation correctly updates Monthly/Yearly Total, logs the delta, and is undoable
- No backend, no accounts, no bank credentials anywhere in the build

---

## 10. Roadmap Beyond v1 `[PM Portfolio Asset]`

Framed as sequenced future work, not missing features:

1. Companion app — price-hike alerts, subscription history, saved-savings history (this is the natural lead-in to an account-based, monetizable v2)
2. Exportable/shareable summary (image or PDF)
3. Real-time price scraping (replacing the hand-curated dataset's refresh cadence)
4. Multi-country catalogs and currencies

---

## 11. Open Items Before Phase 3 Locks

1. **Research framing mismatch** (§2) — decide: pivot-rationale note, follow-up interviews, or proceed as-is.
2. **Canonical data schema** — reconcile §5's draft interfaces against the actual scoped file from earlier work; paste it in if you want it embedded verbatim instead of redrafted.
3. **Core flow (§6)** is a draft for build-tool purposes only — needs explicit sign-off before treating as locked Phase 3 output.

---

**Next step:** confirm or amend the open items above, then move to locking Phase 3 (flow design) using §6 as the starting draft — or, if you'd rather feed this PRD straight into an AI build tool first and iterate on the flow visually, that's a reasonable alternative sequencing too.
