export const FEATURE_FLAGS = {
  // Active MVP modules
  auth: { visible: true, enabled: true },
  customerMarketplace: { visible: true, enabled: true },
  vendorApp: { visible: true, enabled: true },
  driverApp: { visible: true, enabled: true },
  adminPortal: { visible: true, enabled: true },
  payments: { visible: true, enabled: true },
  instantDelivery: { visible: true, enabled: true },
  scheduledDelivery: { visible: true, enabled: true },
  customizedMeals: { visible: true, enabled: true },
  notifications: { visible: true, enabled: true },
  support: { visible: true, enabled: true },

  // Coming soon modules
  subscriptionPlans: { visible: true, enabled: false },
  customerWallet: { visible: true, enabled: false },
  loyaltyRewards: { visible: true, enabled: false },
  referralProgram: { visible: true, enabled: false },
  corporateOrders: { visible: true, enabled: false },
  enterpriseAccounts: { visible: true, enabled: false },
  communityFeed: { visible: true, enabled: false },
  aiRecommendations: { visible: true, enabled: false },
  premiumMembership: { visible: true, enabled: false },
  smartPromotions: { visible: true, enabled: false },
  giftCards: { visible: true, enabled: false },
  analytics: { visible: true, enabled: false },
  vendorFinance: { visible: true, enabled: false },
  driverIncentives: { visible: true, enabled: false },
  bulkOrdering: { visible: true, enabled: false },
  advancedSearch: { visible: true, enabled: false },
  warehouse: { visible: true, enabled: false },
  grocery: { visible: true, enabled: false },
  marketplaceExpansion: { visible: true, enabled: false },
};

export function getFeatureFlag(featureKey) {
  return FEATURE_FLAGS[featureKey] || { visible: false, enabled: false };
}

export function isFeatureVisible(featureKey) {
  const feature = getFeatureFlag(featureKey);
  return feature.visible === true;
}

export function isFeatureEnabled(featureKey) {
  const feature = getFeatureFlag(featureKey);
  return feature.visible === true && feature.enabled === true;
}
