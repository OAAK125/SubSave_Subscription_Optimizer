# SubSave: Subscription Cost Optimizer

> Most subscription trackers show you what you spend. SubSave shows you how to spend less on the subscriptions you actually want to keep.

**Live demo:** [Link](https://sub-save-subscription-optimizer-sub.vercel.app/) · **Case study:** [Link](https://oaak.framer.website/projects/subsave-subscription-cost-optimizer)

---

## At a glance

| | |
|---|---|
| **What it is** | A manual-entry tool that finds bundles and cheaper alternatives for your subscriptions |
| **Who it's for** | People who keep some subscriptions on purpose (learning, family, a favourite show) and want to pay less for them |
| **North Star metric** | Savings accepted per session |
| **Status** | v1 shipped, early results from 5 testers |
| **Role** | Product manager and designer |

---

## The problem

Most people can't fully account for the subscriptions on their bank statement. Existing trackers mainly help them cancel, but they overlook substitutes like student discounts, bundle opportunities, and cheaper alternatives.

Households spend about **$219/month** on subscriptions but estimate about **$86/month**. That's a **$133/month gap**, roughly **$1,600/year** (C+R Research, 2022).

---

## How it works

1. **Select** your subscriptions from a searchable catalog, grouped by category
2. **See** your monthly and yearly totals, always visible
3. **Review** bundle and cheaper-alternative recommendations
4. **Accept** a recommendation to apply the savings (and undo it if you change your mind)
5. **Follow** a find-and-cancel guide for the platforms you're switching from

---

## v1 scope

The leanest version that tests one hypothesis: *people will act on recommendations that show them how to pay less.*

**Must have**
- Subscription selector (search-and-click, catalog by category)
- Monthly and yearly total, always visible
- Bundle recommendations
- Alternative recommendations
- Savings summary with accept-to-apply
- Find and cancel guides, per platform
- Personalization prompt (student status, etc.)
- Undo on accept

**Won't have (v2 candidates once core adoption is validated)**
- Companion app (alerts, history, trends)
- Exportable summary (PDF/image)
- Real-time price scraping
- Multi-country support

---

## Key product decisions

| Decision | Chose | Over | Why |
|---|---|---|---|
| Framing | Jobs To Be Done | User stories | Forced a precise definition of "cheaper" |
| North Star | Savings accepted per session | Total spend tracked | Measures behaviour change, not visibility |
| Data entry | Manual | Bank linking | Tests the hypothesis with less risk and respects privacy |
| Recommendations | Optional | Always-on | Research showed two opposite user camps |

---

## Research

- **5 informal user interviews** with three questions on spend awareness, cancelling, and willingness to act on savings
- **Key finding:** users split into two camps. Camp A already tracks everything and finds a recommender redundant. Camp B has no idea what they spend and welcomes the help.
- **Competitive audit:** Rocket Money, Bobby, and Capital One's tracker all show spend, but none recommend bundles or cheaper alternatives.

---

## Early results

| Metric | Result |
|---|---|
| Early users | 5 |
| Users accepting at least one recommendation | 3 of 5 (60%) |
| Total recommendations surfaced | 15 |
| Recommendations accepted | 9 of 15 (60%) |
| Estimated monthly savings identified | $32 |
| Avg. recommendations surfaced per user | 3 |
| Avg. accepted recommendations per user | 1.8 |
| Avg. monthly savings per tester | $6.40 |

*Small sample: directional, not statistically significant.*

---

## Tech stack

- Frontend: Typescript
- Backend / data: Static .json file
- Design: Figma , Google Stitch
- Hosting: Vercel
- AI: Claude , Replit


---

## What's next

- Test the acceptance rate with more users
- See which recommendation type (bundle or alternative) gets accepted most
- Use the evidence to decide which v2 candidates earn a build

---

## Data source

Spending figures from C+R Research, 2022. The study is widely cited but dated, which is why SubSave's own user research came first.

---

## Screenshots

### Subscription selector
![Home Page](<img width="1280" height="4736" alt="sub-save-subscription-optimizer-sub vercel app-2026-12-01-2247" src="https://github.com/user-attachments/assets/09b1f756-8765-4812-aa68-a67b789cc99f" />
)


### Selected Subscriptions
![Selected Subscriptions](<img width="937" height="405" alt="Screenshot 2026-12-01 225459" src="https://github.com/user-attachments/assets/8cdcb01e-aac2-49f6-9e3e-ebb64fc0e567" />
)


### Student Pop-up Option
![Student Pop-up Option](<img width="640" height="292" alt="Screenshot 2026-12-01 225515" src="https://github.com/user-attachments/assets/ee20bcef-83f0-4afb-ba39-8e8ee261119e" />
)


### Recommendations
![Bundle Recommendations](<img width="587" height="327" alt="Screenshot 2026-12-01 225533" src="https://github.com/user-attachments/assets/22478e25-7354-4b44-a7c3-68265eabb3a9" />
)

![Alternatives Recommendations](<img width="649" height="270" alt="Screenshot 2026-12-01 225600" src="https://github.com/user-attachments/assets/9ff9b6c5-080d-4bd5-b234-89f524d35f54" />
)

![Student Recommendations](<img width="596" height="226" alt="Screenshot 2026-12-01 230132" src="https://github.com/user-attachments/assets/0ba22390-a163-4d44-a326-52d08e1bc6f6" />
)

### Savings summary and accept flow
![Savings summary](<img width="843" height="406" alt="Screenshot 2026-12-01 225622" src="https://github.com/user-attachments/assets/6fb57ee8-225d-42c8-af84-e0646c0d4eeb" />
)

![Steps to implement savings](<img width="766" height="401" alt="Screenshot 2026-12-01 225636" src="https://github.com/user-attachments/assets/99273d2b-25c3-4570-8f14-4c5c536f7aeb" />
)

---

## Author

**Obaapa Ama Ampaben-Kyereme** · [Portfolio](https://oaak.framer.website)
