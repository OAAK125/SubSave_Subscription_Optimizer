/**
 * Subscription Cost Optimizer — Guides Data Layer (Phase 4, Step 6)
 * ------------------------------------------------------------------
 * [Execution Asset]
 *
 * Two-track content per the roadmap: "find" (locate/confirm you're paying
 * for it) and "cancel" (actually stop paying), each broken out per platform
 * where the flow genuinely differs (iOS, Android, Web, or bank/card
 * statement review for anything billed outside an app-store subscription).
 *
 * Architecture note: guides are keyed PER PROVIDER, not per catalog SKU.
 * Cancelling "Netflix (Premium)" and "Netflix (Standard with Ads)" is the
 * same flow — only the tier changes, not the cancellation path. Each guide
 * lists which subscriptionCatalog ids it covers via `serviceIds`, so the UI
 * can look up a guide from any SKU with a single map lookup.
 *
 * Data provenance: steps reflect stable, well-documented platform patterns
 * (iOS Settings, Google Play, standard web account-settings flows) and
 * publicly known provider cancellation paths as of general knowledge.
 * Entries flagged for review have menu labels or steps that are
 * more likely to have shifted recently (redesigns, retention-flow changes)
 * and should be confirmed against the live provider site/app before ship —
 * this is the same "will go stale without a refresh process" risk the PRD
 * already flagged for the pricing catalog, and it applies here too.
 *
 * A broken or vague cancel guide undercuts the whole premise of the tool,
 * per the roadmap's own note — treat verification of these as a Phase 5
 * pre-launch task, not optional polish.
 */

// ---------------------------------------------------------------------------
// Interfaces
// ---------------------------------------------------------------------------

export type GuidePlatform = 'ios' | 'android' | 'web' | 'bank_statement';

export interface PlatformSteps {
  platform: GuidePlatform;
  steps: string[];
}

export interface SubscriptionGuide {
  id: string;                    // guide id, e.g. 'netflix'
  displayName: string;           // provider display name
  serviceIds: string[];           // subscriptionCatalog ids this guide covers
  findSteps: PlatformSteps[];
  cancelSteps: PlatformSteps[];
  verificationStatus: 'stable' | 'needsReview'; // 'needsReview' = flag to user in UI/dev notes
  note?: string;                  // e.g. review context, or retention-offer warning
}

// ---------------------------------------------------------------------------
// Shared generic steps (reused across providers where the platform mechanic
// itself — not the provider — is what's being described)
// ---------------------------------------------------------------------------

const genericFindIOS: PlatformSteps = {
  platform: 'ios',
  steps: [
    'Open Settings',
    'Tap your name/Apple ID banner at the top',
    'Tap Subscriptions',
    'Review the list — this shows only subscriptions billed through Apple, not ones billed directly by the provider',
  ],
};

const genericFindAndroid: PlatformSteps = {
  platform: 'android',
  steps: [
    'Open the Google Play Store app',
    'Tap your profile icon (top right)',
    'Tap Payments & subscriptions → Subscriptions',
    'Review the list — this shows only subscriptions billed through Google Play, not ones billed directly by the provider',
  ],
};

const genericFindBank: PlatformSteps = {
  platform: 'bank_statement',
  steps: [
    'Open your bank or card issuer\'s app/website',
    'Filter or search transactions for the provider name',
    'Check for a recurring monthly or annual charge of the same amount',
    'Note the billing date — useful for timing a cancellation before the next charge',
  ],
};

const genericCancelIOS: PlatformSteps = {
  platform: 'ios',
  steps: [
    'Settings → your name → Subscriptions',
    'Tap the subscription',
    'Tap Cancel Subscription (if you don\'t see this option, the subscription is already set to expire or is billed outside Apple)',
    'Confirm — access continues until the end of the current billing period',
  ],
};

const genericCancelAndroid: PlatformSteps = {
  platform: 'android',
  steps: [
    'Google Play Store → profile icon → Payments & subscriptions → Subscriptions',
    'Tap the subscription',
    'Tap Cancel subscription',
    'Follow the prompts — you may be shown a retention offer before the cancellation confirms',
  ],
};

// ---------------------------------------------------------------------------
// Guides — 23 unique providers covering all 43 catalog entries
// ---------------------------------------------------------------------------

export const subscriptionGuides: SubscriptionGuide[] = [
  {
    id: 'netflix',
    displayName: 'Netflix',
    serviceIds: ['netflix-standard-ads', 'netflix-standard', 'netflix-premium'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at netflix.com',
          'Click your profile icon → Account',
          'Under Membership & Billing, click Cancel Membership',
          'Confirm — access continues through the end of the paid period',
        ],
      },
      genericCancelIOS,
      genericCancelAndroid,
    ],
    verificationStatus: 'stable',
    note: 'Netflix is billed directly (not exclusively via app stores) for most sign-up paths — direct the user to the web flow first.',
  },
  {
    id: 'disney-plus',
    displayName: 'Disney+',
    serviceIds: ['disney-plus-ads', 'disney-plus-premium'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at disneyplus.com',
          'Click your profile icon → Account',
          'Under Subscription, click Cancel Subscription',
          'Follow the confirmation prompts',
        ],
      },
      genericCancelIOS,
      genericCancelAndroid,
    ],
    verificationStatus: 'needsReview',
    note: 'Disney has consolidated billing/account flows with Hulu in some regions/bundles; confirm current menu path if the user is on a bundled plan rather than standalone Disney+.',
  },
  {
    id: 'hulu',
    displayName: 'Hulu',
    serviceIds: ['hulu-ads'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at hulu.com',
          'Click your profile icon → Account',
          'Under Your Subscription, click Cancel',
          'Hulu will likely present a retention offer (discount or pause) — decline if you want to proceed',
          'Confirm cancellation',
        ],
      },
      genericCancelIOS,
      genericCancelAndroid,
    ],
    verificationStatus: 'stable',
    note: 'Retention offer step is well-documented and worth surfacing in-app so users aren\'t caught off guard (mirrors Alex\'s interview experience).',
  },
  {
    id: 'max',
    displayName: 'Max',
    serviceIds: ['max-basic-ads', 'max-standard', 'max-ultimate'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at max.com',
          'Click your profile icon → Settings',
          'Go to Subscription',
          'Click Cancel Subscription and confirm',
        ],
      },
      genericCancelIOS,
      genericCancelAndroid,
    ],
    verificationStatus: 'needsReview',
    note: 'Max has rebranded/restructured its account UI more than once (HBO Max → Max); reconfirm current menu labels before ship.',
  },
  {
    id: 'prime-video',
    displayName: 'Amazon Prime Video',
    serviceIds: ['prime-video-standalone'],
    findSteps: [genericFindBank],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at amazon.com',
          'Go to Account & Lists → Prime Membership (or amazon.com/manageyourprime)',
          'Click Manage Membership → End Membership (or "End Prime Video only" if listed separately as an add-on)',
          'Follow the confirmation prompts',
        ],
      },
    ],
    verificationStatus: 'needsReview',
    note: 'Whether "Prime Video only" appears as a distinct cancel path depends on how the user originally subscribed (Prime Video-only vs. it being tucked under full Prime); flag this branching in the UI copy.',
  },
  {
    id: 'peacock',
    displayName: 'Peacock',
    serviceIds: ['peacock-select', 'peacock-premium'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at peacocktv.com',
          'Click your profile icon → Plan Settings',
          'Click Cancel Subscription',
          'Confirm — check whether billed via Peacock directly or via an app store, since that changes which cancel path actually takes effect',
        ],
      },
      genericCancelIOS,
      genericCancelAndroid,
    ],
    verificationStatus: 'stable',
  },
  {
    id: 'paramount-plus',
    displayName: 'Paramount+',
    serviceIds: ['paramount-plus-essential'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at paramountplus.com',
          'Click your profile icon → Account',
          'Click Cancel Subscription',
          'Important: if you signed up through a third party (Apple, Roku, Amazon Prime Channels, a cable/carrier bundle), you must cancel through that third party instead — cancelling on the Paramount+ site alone will not stop the charge',
        ],
      },
      genericCancelIOS,
      genericCancelAndroid,
    ],
    verificationStatus: 'stable',
    note: 'This is directly the failure mode Jordan described in interviews (Paramount+, unsure which provider they signed up through) — this guide should be surfaced prominently and the multi-provider warning should not be buried.',
  },
  {
    id: 'apple-tv-plus',
    displayName: 'Apple TV+',
    serviceIds: ['apple-tv-plus'],
    findSteps: [genericFindIOS, genericFindBank],
    cancelSteps: [genericCancelIOS],
    verificationStatus: 'stable',
    note: 'Billed exclusively through Apple — always cancels via the standard iOS Subscriptions path, no separate web/Android flow.',
  },
  {
    id: 'spotify',
    displayName: 'Spotify',
    serviceIds: ['spotify-individual', 'spotify-duo', 'spotify-family', 'spotify-student'],
    findSteps: [genericFindBank],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at spotify.com/account',
          'Under Your plan, click Change plan (or find the cancel link on the plan page)',
          'Select Cancel Premium',
          'Confirm — access continues through the end of the billing period',
        ],
      },
    ],
    verificationStatus: 'stable',
    note: 'Spotify is billed directly regardless of sign-up device, so the web account page is the authoritative cancel path even for mobile-app subscribers.',
  },
  {
    id: 'apple-music',
    displayName: 'Apple Music',
    serviceIds: ['apple-music-individual', 'apple-music-family', 'apple-music-student'],
    findSteps: [genericFindIOS, genericFindBank],
    cancelSteps: [genericCancelIOS],
    verificationStatus: 'stable',
    note: 'Billed through Apple — standard iOS Subscriptions cancel path.',
  },
  {
    id: 'youtube-premium',
    displayName: 'YouTube Premium',
    serviceIds: ['youtube-premium-individual', 'youtube-premium-student'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Go to youtube.com/paid-memberships',
          'Click Manage membership next to YouTube Premium',
          'Click Deactivate/Cancel membership',
          'Confirm',
        ],
      },
      genericCancelIOS,
      genericCancelAndroid,
    ],
    verificationStatus: 'stable',
  },
  {
    id: 'youtube-music-premium',
    displayName: 'YouTube Music Premium',
    serviceIds: ['youtube-music-premium'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Go to youtube.com/paid_memberships',
          'Click Manage membership next to YouTube Music Premium',
          'Click Deactivate/Cancel membership',
          'Confirm',
        ],
      },
      genericCancelIOS,
      genericCancelAndroid,
    ],
    verificationStatus: 'stable',
  },
  {
    id: 'amazon-music-unlimited',
    displayName: 'Amazon Music Unlimited',
    serviceIds: ['amazon-music-unlimited-prime'],
    findSteps: [genericFindBank],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at amazon.com/musicunlimited',
          'Go to Settings → Manage Subscription',
          'Click Cancel Subscription',
          'Confirm',
        ],
      },
    ],
    verificationStatus: 'needsReview',
    note: 'Amazon periodically restructures its subscription-management hub across Amazon Music, Prime, and Audible — confirm the exact settings path is still current.',
  },
  {
    id: 'icloud-plus',
    displayName: 'iCloud+',
    serviceIds: ['icloud-200gb', 'icloud-2tb'],
    findSteps: [genericFindIOS, genericFindBank],
    cancelSteps: [
      {
        platform: 'ios',
        steps: [
          'Settings → your name → iCloud → Manage Account Storage (or Manage Storage)',
          'Tap Change Storage Plan',
          'Select the free 5GB tier',
          'Confirm — note this also removes paid storage immediately/at renewal depending on iOS version, so back up anything over 5GB first',
        ],
      },
    ],
    verificationStatus: 'needsReview',
    note: '"Downgrade to free tier" is functionally the cancel action for iCloud+ since there\'s no separate cancel button — confirm this is still accurate and warn users clearly about the storage-loss risk before they proceed.',
  },
  {
    id: 'google-one',
    displayName: 'Google One',
    serviceIds: ['google-one-200gb', 'google-one-2tb'],
    findSteps: [genericFindAndroid, genericFindBank],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Go to one.google.com',
          'Click Settings (or your profile) → Manage subscription',
          'Click Cancel subscription (or Downgrade to the free tier)',
          'Confirm — back up anything over the free 15GB limit first',
        ],
      },
    ],
    verificationStatus: 'stable',
  },
  {
    id: 'dropbox-plus',
    displayName: 'Dropbox Plus',
    serviceIds: ['dropbox-plus-2tb'],
    findSteps: [genericFindBank],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at dropbox.com',
          'Click your avatar → Settings → Plan',
          'Click Cancel plan',
          'Follow the prompts — Dropbox may offer a discount to stay',
        ],
      },
    ],
    verificationStatus: 'stable',
  },
  {
    id: 'microsoft-365',
    displayName: 'Microsoft 365 Personal',
    serviceIds: ['microsoft-365-personal'],
    findSteps: [genericFindBank],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at account.microsoft.com/services',
          'Find Microsoft 365 under Subscriptions',
          'Click Manage → Cancel',
          'Confirm — Microsoft may offer to pause instead of cancel',
        ],
      },
    ],
    verificationStatus: 'stable',
  },
  {
    id: 'chatgpt-plus',
    displayName: 'ChatGPT Plus',
    serviceIds: ['chatgpt-plus'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at chatgpt.com',
          'Click your profile → Settings',
          'Go to the Subscription tab',
          'Click Manage my subscription → Cancel plan',
        ],
      },
      genericCancelIOS,
      genericCancelAndroid,
    ],
    verificationStatus: 'needsReview',
    note: 'Settings UI location for billing has moved before as the ChatGPT product surface has evolved quickly — reconfirm path before ship.',
  },
  {
    id: 'xbox-game-pass',
    displayName: 'Xbox Game Pass',
    serviceIds: ['xbox-game-pass-essential', 'xbox-game-pass-ultimate'],
    findSteps: [genericFindBank],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at account.microsoft.com/services',
          'Find Xbox Game Pass under Subscriptions',
          'Click Manage → Turn off recurring billing (or Cancel)',
          'Confirm',
        ],
      },
    ],
    verificationStatus: 'stable',
  },
  {
    id: 'ps-plus',
    displayName: 'PlayStation Plus',
    serviceIds: ['ps-plus-essential', 'ps-plus-extra', 'ps-plus-premium'],
    findSteps: [genericFindBank],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at account.sonyentertainmentnetwork.com (or via the PS5/PS4 console: Settings → Users and Accounts → Payment and Subscriptions)',
          'Go to PlayStation Plus subscription management',
          'Click Turn off Auto-Renew (or Cancel)',
          'Confirm — access continues through the paid period',
        ],
      },
    ],
    verificationStatus: 'stable',
  },
  {
    id: 'peloton',
    displayName: 'Peloton App',
    serviceIds: ['peloton-app-one', 'peloton-app-plus'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at members.onepeloton.com',
          'Go to Account → Membership',
          'Click Cancel Membership',
          'Follow prompts — a save/pause offer is commonly presented first',
        ],
      },
      genericCancelIOS,
      genericCancelAndroid,
    ],
    verificationStatus: 'needsReview',
    note: 'Cancel path differs depending on whether the app subscription was purchased via web, iOS, or Android — Peloton explicitly requires cancelling through the original purchase channel; surface this clearly in the guide UI.',
  },
  {
    id: 'strava',
    displayName: 'Strava',
    serviceIds: ['strava-premium'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at strava.com',
          'Go to Settings → My Account',
          'Click Cancel Subscription',
          'Confirm',
        ],
      },
      genericCancelIOS,
      genericCancelAndroid,
    ],
    verificationStatus: 'stable',
    note: 'Same original-purchase-channel caveat as Peloton applies here if bought via app store.',
  },
  {
    id: 'doordash-dashpass',
    displayName: 'DoorDash DashPass',
    serviceIds: ['doordash-dashpass', 'doordash-dashpass-student'],
    findSteps: [genericFindBank],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at doordash.com',
          'Go to Account → Manage DashPass',
          'Click End Subscription',
          'Confirm',
        ],
      },
    ],
    verificationStatus: 'stable',
  },
  {
    id: 'uber-one',
    displayName: 'Uber One',
    serviceIds: ['uber-one'],
    findSteps: [genericFindBank, genericFindIOS, genericFindAndroid],
    cancelSteps: [
      {
        platform: 'web',
        steps: [
          'Log in at uber.com (or open the Uber/Uber Eats app)',
          'Go to Account → Uber One',
          'Click Manage Membership → End Membership',
          'Confirm',
        ],
      },
    ],
    verificationStatus: 'stable',
  },
];

// ---------------------------------------------------------------------------
// Lookup helper — maps any catalog SKU id to its guide
// ---------------------------------------------------------------------------

const skuToGuideMap: Record<string, string> = subscriptionGuides.reduce(
  (acc, guide) => {
    guide.serviceIds.forEach((sid) => {
      acc[sid] = guide.id;
    });
    return acc;
  },
  {} as Record<string, string>
);

export function getGuideForServiceId(serviceId: string): SubscriptionGuide | undefined {
  const guideId = skuToGuideMap[serviceId];
  return subscriptionGuides.find((g) => g.id === guideId);
}
