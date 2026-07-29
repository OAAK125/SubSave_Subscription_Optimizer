export interface SubscriptionEntry {
  id: string;
  name: string;
  category: string;
  tier: string;
  monthlyPrice: number;
  yearlyPrice?: number;
}

export interface BundleRule {
  id: string;
  requiredServiceIds: string[];
  bundleName: string;
  bundlePrice: number;
  bundlePriceYearly: number;
}

export interface AlternativeRule {
  id: string;
  targetServiceId: string;
  alternativeName: string;
  alternativePrice: number;
  requiresPersonalizationFlag?: string;
  tradeoffNote: string;
}

export const CATALOG: SubscriptionEntry[] = [
  // Streaming
  { id: 'netflix-standard', name: 'Netflix', category: 'streaming', tier: 'Standard with Ads', monthlyPrice: 7.00, yearlyPrice: 84.00 },
  { id: 'netflix-premium', name: 'Netflix', category: 'streaming', tier: 'Premium', monthlyPrice: 22.99, yearlyPrice: 275.88 },
  { id: 'hulu-basic', name: 'Hulu', category: 'streaming', tier: 'With Ads', monthlyPrice: 7.99, yearlyPrice: 95.88 },
  { id: 'hulu-no-ads', name: 'Hulu', category: 'streaming', tier: 'No Ads', monthlyPrice: 17.99, yearlyPrice: 215.88 },
  { id: 'disney-plus', name: 'Disney+', category: 'streaming', tier: 'With Ads', monthlyPrice: 7.99, yearlyPrice: 95.88 },
  { id: 'hbo-max', name: 'Max', category: 'streaming', tier: 'With Ads', monthlyPrice: 9.99, yearlyPrice: 99.99 },
  { id: 'amazon-prime-video', name: 'Prime Video', category: 'streaming', tier: 'Standard', monthlyPrice: 8.99, yearlyPrice: 107.88 },
  { id: 'apple-tv', name: 'Apple TV+', category: 'streaming', tier: 'Standard', monthlyPrice: 9.99, yearlyPrice: 99.99 },
  { id: 'paramount-plus', name: 'Paramount+', category: 'streaming', tier: 'Essential', monthlyPrice: 7.99, yearlyPrice: 59.99 },
  { id: 'peacock', name: 'Peacock', category: 'streaming', tier: 'Premium', monthlyPrice: 7.99, yearlyPrice: 79.99 },
  { id: 'espn-plus', name: 'ESPN+', category: 'streaming', tier: 'Standard', monthlyPrice: 10.99, yearlyPrice: 109.99 },
  // Music
  { id: 'spotify-premium', name: 'Spotify', category: 'music', tier: 'Premium', monthlyPrice: 11.99, yearlyPrice: 143.88 },
  { id: 'apple-music', name: 'Apple Music', category: 'music', tier: 'Individual', monthlyPrice: 10.99, yearlyPrice: 131.88 },
  { id: 'youtube-music', name: 'YouTube Music', category: 'music', tier: 'Premium', monthlyPrice: 10.99, yearlyPrice: 131.88 },
  { id: 'tidal', name: 'Tidal', category: 'music', tier: 'HiFi', monthlyPrice: 10.99, yearlyPrice: 131.88 },
  { id: 'amazon-music', name: 'Amazon Music', category: 'music', tier: 'Unlimited', monthlyPrice: 10.99, yearlyPrice: 107.88 },
  // Cloud Storage
  { id: 'icloud-50gb', name: 'iCloud+', category: 'cloud_storage', tier: '50GB', monthlyPrice: 0.99 },
  { id: 'icloud-200gb', name: 'iCloud+', category: 'cloud_storage', tier: '200GB', monthlyPrice: 2.99, yearlyPrice: 35.88 },
  { id: 'google-one-basic', name: 'Google One', category: 'cloud_storage', tier: '100GB', monthlyPrice: 1.99, yearlyPrice: 19.99 },
  { id: 'google-one-standard', name: 'Google One', category: 'cloud_storage', tier: '200GB', monthlyPrice: 2.99, yearlyPrice: 29.99 },
  { id: 'dropbox-plus', name: 'Dropbox', category: 'cloud_storage', tier: 'Plus (2TB)', monthlyPrice: 11.99, yearlyPrice: 119.99 },
  { id: 'microsoft-365-personal', name: 'Microsoft 365', category: 'cloud_storage', tier: 'Personal', monthlyPrice: 6.99, yearlyPrice: 69.99 },
  // Fitness
  { id: 'peloton', name: 'Peloton', category: 'fitness', tier: 'All-Access', monthlyPrice: 44.00, yearlyPrice: 528.00 },
  { id: 'apple-fitness', name: 'Apple Fitness+', category: 'fitness', tier: 'Individual', monthlyPrice: 9.99, yearlyPrice: 99.99 },
  { id: 'noom', name: 'Noom', category: 'fitness', tier: 'Standard', monthlyPrice: 70.00, yearlyPrice: 209.00 },
  { id: 'calm', name: 'Calm', category: 'fitness', tier: 'Premium', monthlyPrice: 14.99, yearlyPrice: 69.99 },
  { id: 'headspace', name: 'Headspace', category: 'fitness', tier: 'Monthly', monthlyPrice: 12.99, yearlyPrice: 69.99 },
  // Food Delivery
  { id: 'doordash-dashpass', name: 'DashPass', category: 'food_delivery', tier: 'Monthly', monthlyPrice: 9.99, yearlyPrice: 96.00 },
  { id: 'instacart-plus', name: 'Instacart+', category: 'food_delivery', tier: 'Monthly', monthlyPrice: 9.99, yearlyPrice: 99.00 },
  { id: 'uber-one', name: 'Uber One', category: 'food_delivery', tier: 'Monthly', monthlyPrice: 9.99, yearlyPrice: 99.99 },
  // Software / Productivity
  { id: 'adobe-creative-cloud', name: 'Adobe CC', category: 'software', tier: 'All Apps', monthlyPrice: 59.99, yearlyPrice: 599.99 },
  { id: 'adobe-photography', name: 'Adobe CC', category: 'software', tier: 'Photography', monthlyPrice: 19.99, yearlyPrice: 239.88 },
  { id: 'notion-plus', name: 'Notion', category: 'software', tier: 'Plus', monthlyPrice: 10.00, yearlyPrice: 96.00 },
  { id: 'slack-pro', name: 'Slack', category: 'software', tier: 'Pro', monthlyPrice: 7.25, yearlyPrice: 87.00 },
  { id: 'chatgpt-plus', name: 'ChatGPT Plus', category: 'software', tier: 'Plus', monthlyPrice: 20.00, yearlyPrice: 240.00 },
  { id: 'github-pro', name: 'GitHub', category: 'software', tier: 'Pro', monthlyPrice: 4.00, yearlyPrice: 48.00 },
  { id: 'figma-professional', name: 'Figma', category: 'software', tier: 'Professional', monthlyPrice: 12.00, yearlyPrice: 144.00 },
  { id: 'youtube-premium', name: 'YouTube Premium', category: 'software', tier: 'Individual', monthlyPrice: 13.99, yearlyPrice: 139.99 },
  { id: 'amazon-prime', name: 'Amazon Prime', category: 'food_delivery', tier: 'Monthly', monthlyPrice: 14.99, yearlyPrice: 139.00 },
];

export const BUNDLE_RULES: BundleRule[] = [
  { id: 'disney-bundle-duo', requiredServiceIds: ['disney-plus', 'hulu-basic'], bundleName: 'Disney Bundle (Disney+ + Hulu)', bundlePrice: 9.99, bundlePriceYearly: 119.88 },
  { id: 'disney-bundle-trio', requiredServiceIds: ['disney-plus', 'hulu-basic', 'espn-plus'], bundleName: 'Disney Bundle Trio (Disney+ + Hulu + ESPN+)', bundlePrice: 14.99, bundlePriceYearly: 179.88 },
  { id: 'apple-one-individual', requiredServiceIds: ['apple-music', 'apple-tv', 'apple-fitness'], bundleName: 'Apple One Individual', bundlePrice: 19.95, bundlePriceYearly: 239.40 },
  { id: 'amazon-bundle', requiredServiceIds: ['amazon-prime-video', 'amazon-music'], bundleName: 'Amazon Prime (includes video + music)', bundlePrice: 14.99, bundlePriceYearly: 139.00 },
];

export const ALTERNATIVE_RULES: AlternativeRule[] = [
  { id: 'netflix-to-ads', targetServiceId: 'netflix-premium', alternativeName: 'Netflix Standard with Ads', alternativePrice: 7.00, tradeoffNote: 'Ad-supported, 1080p cap' },
  { id: 'hulu-to-ads', targetServiceId: 'hulu-no-ads', alternativeName: 'Hulu with Ads', alternativePrice: 7.99, tradeoffNote: 'Ad-supported' },
  { id: 'spotify-student', targetServiceId: 'spotify-premium', alternativeName: 'Spotify Student Plan', alternativePrice: 5.99, requiresPersonalizationFlag: 'student', tradeoffNote: 'Must verify student status' },
  { id: 'apple-music-student', targetServiceId: 'apple-music', alternativeName: 'Apple Music Student Plan', alternativePrice: 5.99, requiresPersonalizationFlag: 'student', tradeoffNote: 'Must verify student status' },
  { id: 'calm-to-headspace', targetServiceId: 'calm', alternativeName: 'Headspace (annual)', alternativePrice: 5.83, tradeoffNote: 'Different content library, $69.99/yr billed annually' },
  { id: 'headspace-to-calm', targetServiceId: 'headspace', alternativeName: 'Calm (annual)', alternativePrice: 5.83, tradeoffNote: 'Different content library, $69.99/yr billed annually' },
  { id: 'adobe-to-photography', targetServiceId: 'adobe-creative-cloud', alternativeName: 'Adobe Photography Plan', alternativePrice: 19.99, tradeoffNote: 'Photoshop + Lightroom only' },
  { id: 'tidal-to-spotify', targetServiceId: 'tidal', alternativeName: 'Spotify Premium', alternativePrice: 11.99, tradeoffNote: 'Comparable audio quality, larger library' },
  { id: 'peloton-to-apple', targetServiceId: 'peloton', alternativeName: 'Apple Fitness+', alternativePrice: 9.99, tradeoffNote: 'No hardware classes, wide variety of workouts' },
  { id: 'noom-to-free', targetServiceId: 'noom', alternativeName: 'MyFitnessPal (free tier)', alternativePrice: 0, tradeoffNote: 'Less coaching, but calorie tracking is free' },
  { id: 'dropbox-to-google', targetServiceId: 'dropbox-plus', alternativeName: 'Google One 200GB', alternativePrice: 2.99, tradeoffNote: '2TB → 200GB storage reduction' },
  { id: 'chatgpt-to-free', targetServiceId: 'chatgpt-plus', alternativeName: 'Claude.ai (free tier)', alternativePrice: 0, tradeoffNote: 'Different AI, no DALL-E or Advanced Data Analysis' },
];
