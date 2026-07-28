const FEATURE_FLAGS = {
  // MVP-first explicit feature map
  MVP_CORE: {
    visible: true,
    enabled: true,
    label: 'MVP Core',
    description: 'Foundation modules for the MVP release.',
  },
  LOYALTY_PROGRAM: {
    visible: true,
    enabled: false,
    label: 'Loyalty Program',
    description: 'Loyalty and rewards for post-MVP enterprise rollout.',
  },
  CATERING_ORDERS: {
    visible: true,
    enabled: false,
    label: 'Catering Orders',
    description: 'Bulk ordering and event catering will ship after MVP.',
  },
  REFERRAL_PROGRAM: {
    visible: true,
    enabled: false,
    label: 'Referral Program',
    description: 'Customer referral and incentive programs are post-MVP.',
  },
  COMMUNITY_FEED: {
    visible: true,
    enabled: false,
    label: 'Community Feed',
    description: 'Social engagement and community features are not yet live.',
  },
  AI_RECOMMENDATIONS: {
    visible: true,
    enabled: false,
    label: 'AI Recommendations',
    description: 'AI-driven recommendations are scheduled after MVP.',
  },
  ADVANCED_SEARCH: {
    visible: true,
    enabled: false,
    label: 'Advanced Search',
    description: 'Advanced search and discovery is a future enterprise capability.',
  },
  PREMIUM_MEMBERSHIP: {
    visible: true,
    enabled: false,
    label: 'Premium Membership',
    description: 'Premium member benefits will be added post-MVP.',
  },
  WALLET: {
    visible: true,
    enabled: false,
    label: 'Wallet',
    description: 'Digital wallet support is reserved for later phases.',
  },
};

const MODULE_SCOPE_FLAGS = {
  'src/mvp/': true,
  'src/features/LOYALTY_PROGRAM/': false,
  'src/features/CATERING_ORDERS/': false,
  'src/features/REFERRAL_PROGRAM/': false,
  'src/features/COMMUNITY_FEED/': false,
  'src/features/AI_RECOMMENDATIONS/': false,
  'src/features/ADVANCED_SEARCH/': false,
};

const ROUTE_GUARD_MAP = {
  Splash: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/auth/Splash.js',
    featureName: 'Splash Experience',
    description: 'Launch intro and startup boot sequence.',
  },
  Gate: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/auth/Gate.js',
    featureName: 'Authentication Entry',
    description: 'Sign in and register customers securely.',
  },
  PhoneReg: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/auth/PhoneReg.js',
    featureName: 'Phone Registration',
    description: 'Register or sign in using a mobile number.',
  },
  OtpVerify: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/auth/OtpVerify.js',
    featureName: 'OTP Verification',
    description: 'One-time passcode authentication for secure entry.',
  },
  Home: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/market/Home.js',
    featureName: 'Marketplace Home',
    description: 'Discover restaurants and offers near the user.',
  },
  Discovery: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/market/Discovery.js',
    featureName: 'Search',
    description: 'Search food, restaurants, and cuisines.',
  },
  FilterDrawer: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/market/FilterDrawer.js',
    featureName: 'Filters',
    description: 'Refine results by price, distance, and dietary preferences.',
  },
  StoreCatalog: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/market/StoreCatalog.js',
    featureName: 'Restaurant Details',
    description: 'Restaurant menu and merchant details.',
  },
  ProductDetail: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/market/ProductDetail.js',
    featureName: 'Dish Detail',
    description: 'View item details and add to cart.',
  },
  Cart: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/market/Cart.js',
    featureName: 'Order Summary',
    description: 'Review selected items before checkout.',
  },
  SavedAddress: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/profile/SavedAddress.js',
    featureName: 'Saved Address',
    description: 'Manage and select delivery addresses.',
  },
  CheckoutPanel: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/sub/CheckoutPanel.js',
    featureName: 'Checkout',
    description: 'Confirm totals and submit orders.',
  },
  PaymentSheet: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/pay/PaymentSheet.js',
    featureName: 'Payment',
    description: 'Select payment method and authorize payment.',
  },
  MpesaGateway: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/pay/MpesaGateway.js',
    featureName: 'M-Pesa Payment',
    description: 'Authorize payments through M-Pesa.',
  },
  CardTokenize: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/pay/CardTokenize.js',
    featureName: 'Card Payment',
    description: 'Process card payments with tokenization.',
  },
  LiveTimeline: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/track/LiveTimeline.js',
    featureName: 'Order Status',
    description: 'Track order milestones in real time.',
  },
  MapTracker: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/track/MapTracker.js',
    featureName: 'Order Tracking',
    description: 'Live map tracking of the delivery.',
  },
  SuccessMeal: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/track/SuccessMeal.js',
    featureName: 'Delivery Confirmation',
    description: 'Confirm delivery completion.',
  },
  OrderLedger: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/profile/OrderLedger.js',
    featureName: 'Order History',
    description: 'View past order and transaction history.',
  },
  AccountMain: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/management/AccountMain.js',
    featureName: 'User Profile',
    description: 'Manage account profile and preferences.',
  },
  HelpCenter: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/support/HelpCenter.js',
    featureName: 'Help Center',
    description: 'Customer support and help portal.',
  },
  LiveSupport: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/support/LiveSupport.js',
    featureName: 'Live Support',
    description: 'Live chat support for customers.',
  },

  AuthStack: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/auth/',
    featureName: 'Authentication',
    description: 'Auth flow for MVP users.',
  },
  MarketStack: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/market/',
    featureName: 'Marketplace',
    description: 'Core marketplace functionality.',
  },
  SubHubStack: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/sub/',
    featureName: 'Checkout Flow',
    description: 'Core order checkout flow.',
  },
  PayStack: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/pay/',
    featureName: 'Payments',
    description: 'Core payment flows.',
  },
  TrackStack: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/track/',
    featureName: 'Tracking',
    description: 'Core delivery tracking.',
  },
  ProfileStack: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/management/',
    featureName: 'Profile',
    description: 'Core profile management.',
  },
  SupportStack: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/support/',
    featureName: 'Support',
    description: 'Core support stack.',
  },
  mainShellApp: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/',
    featureName: 'Main Experience',
    description: 'Primary MVP entry shell.',
  },
  home: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/market/Home.js',
    featureName: 'Home',
    description: 'Marketplace landing screen.',
  },
  orders: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/profile/OrderLedger.js',
    featureName: 'Orders',
    description: 'Order ledger and history.',
  },
  account: {
    featureKey: 'MVP_CORE',
    modulePath: 'src/mvp/management/AccountMain.js',
    featureName: 'Account',
    description: 'Account and settings.',
  },
  service: {
    featureKey: 'CATERING_ORDERS',
    modulePath: 'src/features/CATERING_ORDERS/',
    featureName: 'Service Matrix',
    description: 'Enterprise service bundles are scheduled for post-MVP release.',
  },
  favorite: {
    featureKey: 'LOYALTY_PROGRAM',
    modulePath: 'src/features/LOYALTY_PROGRAM/',
    featureName: 'Favorites & Rewards',
    description: 'Favorites and rewards module is post-MVP.',
  },
  nearby: {
    featureKey: 'ADVANCED_SEARCH',
    modulePath: 'src/features/ADVANCED_SEARCH/',
    featureName: 'Nearby Discovery',
    description: 'Advanced discovery is planned after MVP.',
  },
  fudcamp: {
    featureKey: 'COMMUNITY_FEED',
    modulePath: 'src/features/COMMUNITY_FEED/',
    featureName: 'FudCamp Community',
    description: 'Community engagement is reserved for later releases.',
  },
  FudCampStack: {
    featureKey: 'COMMUNITY_FEED',
    modulePath: 'src/features/COMMUNITY_FEED/',
    featureName: 'Community Feed',
    description: 'Social feed and engagement module.',
  },
  DmStack: {
    featureKey: 'COMMUNITY_FEED',
    modulePath: 'src/features/COMMUNITY_FEED/',
    featureName: 'Direct Messaging',
    description: 'Direct messaging and social interactions.',
  },
  CustomStack: {
    featureKey: 'ADVANCED_SEARCH',
    modulePath: 'src/features/ADVANCED_SEARCH/',
    featureName: 'Advanced Customization',
    description: 'Advanced customization workflows.',
  },
  BulkStack: {
    featureKey: 'CATERING_ORDERS',
    modulePath: 'src/features/CATERING_ORDERS/',
    featureName: 'Catering Orders',
    description: 'Bulk and event catering workflows.',
  },
  AiStack: {
    featureKey: 'AI_RECOMMENDATIONS',
    modulePath: 'src/features/AI_RECOMMENDATIONS/',
    featureName: 'AI Recommendations',
    description: 'AI recommendation experiences.',
  },
};

function normalizePath(pathValue) {
  if (!pathValue || typeof pathValue !== 'string') return '';
  return pathValue.replaceAll('\\', '/');
}

export function getFeatureFlag(featureKey) {
  return FEATURE_FLAGS[featureKey] || { visible: false, enabled: false, label: featureKey, description: '' };
}

export function isFeatureEnabled(featureKey) {
  const feature = getFeatureFlag(featureKey);
  return feature.visible === true && feature.enabled === true;
}

export function isFeatureVisible(featureKey) {
  return getFeatureFlag(featureKey).visible === true;
}

export function isPathEnabled(pathValue) {
  const normalizedPath = normalizePath(pathValue);
  const matchedScope = Object.keys(MODULE_SCOPE_FLAGS).find((scopePath) => normalizedPath.startsWith(scopePath));

  if (!matchedScope) return false;
  return MODULE_SCOPE_FLAGS[matchedScope] === true;
}

export function getRouteGuard(routeName) {
  return ROUTE_GUARD_MAP[routeName] || null;
}

export function isRouteEnabled(routeName) {
  const routeGuard = getRouteGuard(routeName);
  if (!routeGuard) {
    return false;
  }

  if (!isFeatureEnabled(routeGuard.featureKey)) return false;
  return isPathEnabled(routeGuard.modulePath);
}

export function getComingSoonPayload(routeName, overrideValues = {}) {
  const routeGuard = getRouteGuard(routeName) || {};

  return {
    featureKey: overrideValues.featureKey || routeGuard.featureKey || 'UNKNOWN_FEATURE',
    featureName: overrideValues.featureName || routeGuard.featureName || routeName || 'Feature',
    description:
      overrideValues.description ||
      routeGuard.description ||
      'This capability is planned for a post-MVP enterprise release.',
    routeName,
  };
}

export function shouldAllowNavigation({ routeName, featureKey, modulePath }) {
  if (featureKey) return isFeatureEnabled(featureKey);
  if (modulePath) return isPathEnabled(modulePath);
  if (routeName) return isRouteEnabled(routeName);
  return false;
}

export { FEATURE_FLAGS, MODULE_SCOPE_FLAGS, ROUTE_GUARD_MAP };
