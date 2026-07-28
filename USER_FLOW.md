# Food Delivery Enterprise - Complete User Flow Documentation

**Last Updated:** May 22, 2026  
**Total Screens:** 80  
**Status:** ✅ Production Ready

---

## Table of Contents

1. [Authentication & Onboarding Flow](#authentication--onboarding-flow)
2. [Core Marketplace Discovery](#core-marketplace-discovery)
3. [Product Viewing & Selection](#product-viewing--selection)
4. [Vendor Navigation](#vendor-navigation)
5. [Discovery & Filtering](#discovery--filtering)
6. [Checkout & Payment](#checkout--payment)
7. [Order Fulfillment & Delivery](#order-fulfillment--delivery)
8. [Account Management & Settings](#account-management--settings)
9. [Support & Help](#support--help)
10. [System Maintenance](#system-maintenance)

---

## Authentication & Onboarding Flow

The journey begins at the primary entry gate, where the **Welcome Splash Gateway** launches, executing background system initialization tasks. It reads cached configurations from local storage and moves seamlessly into the **Dynamic Multilingual Onboarding Intro Deck**, displaying a horizontal sequence of platform overviews.

### Screens in Sequence:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 1 | `WelcomeScreen.js` | Welcome Splash Gateway | System initialization & cached config loading |
| 2 | `OnboardingIntroScreen.js` | Dynamic Multilingual Onboarding Intro Deck | Platform overview carousel |
| 3 | `LanguageSelectionScreen.js` | Bilingual Language Selection Screen | Locale configuration (Swahili/English) |
| 4 | `AuthHubScreen.js` | Unified Authentication Hub | Biometric entry & credential parsing |

### Account Registration Path:

If a user selects mobile onboarding, they progress onto the **Phone Registration Screen**.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 5 | `PhoneRegistrationScreen.js` | Phone Registration Screen | Capture phone number & verify carrier strings |
| 6 | `OTPVerificationScreen.js` | Real-Time OTP Verification Tracker | Six-digit SMS PIN verification |
| 7 | `PasswordCreationScreen.js` | Alphanumeric Password Creation Panel | Validate security rules |
| 8 | `SecurityDashboardScreen.js` | Account Security Dashboard Screen | Security configuration |
| 9 | `CongratulationScreen.js` | Account Created Success Splash | Registration completion |

### Account Recovery Path:

For account recovery, users tap the gateway link to launch the **Forgot Password Reset Initialization Sheet**.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 10 | `ForgotPasswordScreen.js` | Forgot Password Reset Initialization Sheet | Account profile identity validation |
| 11 | `CheckYourEmailScreen.js` | Check Your Email Notification Canvas | Confirm verification links are sent |
| 12 | `SecurityVaultResetScreen.js` | Security Vault Reset Screen | Out-of-band routing receiver for reset tokens |
| 13 | `AltRecoveryQuestionScreen.js` | Alternate Recovery Question Screen | Backup security question challenges |

### Compliance & KYC:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 14 | `KYCIdentityPortalScreen.js` | KYC Identity Portal Screen | National ID card verification |
| 15 | `DocumentUploaderScreen.js` | Crash-Proof Document Uploader Screen | Image attachment upload |
| 16 | `PinSetupScreen.js` | Local Persistent Offline Pin Setup Screen | Local device authentication configuration |
| 17 | `PrivacyPolicyScreen.js` | Privacy Policy Compliance Screen | Legal compliance review |
| 18 | `TermsOfServiceScreen.js` | Terms of Service Agreement Canvas | Terms acceptance |
| 19 | `EnterpriseWelcomeScreen.js` | Enterprise Welcome Gate | B2B corporate portal access |

---

## Core Marketplace Discovery

Once past the authorization layer, the user enters the core marketplace loop via the **MainPage Master Viewport Multiplexer**, the root dashboard container.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 20 | `MainPageScreen.js` | MainPage Master Viewport Multiplexer | Root dashboard with floating navigation |
| 21 | `HomeScreen.js` | Home Discovery Canvas | Main browsing entry point |

### Search & Filtering:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 22 | `AdvancedFilteringScreen.js` | Advanced Filtering Canvas | Price range & criteria adjustment |
| 23 | `SearchDiscoveryScreen.js` | Search Discovery Screen | High-velocity local text search engine |

---

## Product Viewing & Selection

Visual discovery supports real-time layout changes without re-fetching data. Users can switch their product feeds between multiple view modes.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 24 | `HighDensityListScreen.js` | Detailed High-Density Vertical List View | Information-focused row items |
| 25 | `DoubleColumnTileScreen.js` | Double-Column Square Tile Grid View | Balanced visual layout |
| 26 | `SmallRowStripScreen.js` | Small-Row Content Strip View | Fast browsing horizontal strips |
| 27 | `MediaHeroCardScreen.js` | Large Media-Forward Hero Card View | Brand image emphasis |
| 28 | `NearbyMeMapScreen.js` | Nearby Me Geospatial Map View | Digital map with kitchen proximity |

---

## Vendor Navigation

### Initial Vendor Discovery:

Selecting a merchant opens the citywide **Unified Vendor Catalog Grid Screen**.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 29 | `DynamicVendorsGridScreen.js` | Unified Vendor Catalog Grid Screen | Merchant grid layout |
| 30 | `ColdStartProfileScreen.js` | Cold-Start Merchant Profile Node | Dynamic merchant profile from reviews |
| 31 | `VendorProductCatalogScreen.js` | Vendor Product Catalog Menu Screen | Item collections browsing |

### Product Details & Customization:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 32 | `ProductDetailsMasterScreen.js` | Menu Item Detail Master Screen | Portion sizing & customization |
| 33 | `FluidCustomizationStringScreen.js` | Fluid Customization String Interface | Special kitchen instructions |
| 34 | `GlobalWishlistCanvasScreen.js` | Global Database Wishlist Canvas | Save dishes for later |

---

## Discovery & Filtering

To filter dishes by specific criteria, users can access specialized discovery screens.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 35 | `HighlyRatedGridScreen.js` | Highly Rated Grid Screen | View options over 4.7-star threshold |
| 36 | `RecommendedFeedScreen.js` | Machine-Learning Personalized Suggestions Feed | Personalized recommendations |
| 37 | `TrendingNowFeedScreen.js` | Trending Now Order Volume Analytics Panel | Real-time velocity updates |
| 38 | `FlashPromosCanvasScreen.js` | Flash Promos Canvas Countdown Screen | Limited-time discounts |
| 39 | `FreeTierGeofenceScreen.js` | Free Tier Geofence Visual Validator Map | 1.5-kilometer delivery boundary check |

---

## Checkout & Payment

### Shopping cart & Validation:

Items selected across different screens are sent to the **Multi-Vendor Multi-Product Basket Hub**.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 40 | `MultiVendorBasketScreen.js` | Multi-Vendor Multi-Product Basket Hub | Shopping cart by kitchen node |
| 41 | `CouponValidationScreen.js` | Coupon Voucher Validation Terminal | Discount code application |

### Checkout Master Panel:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 42 | `CheckoutMasterPanelScreen.js` | Enterprise Checkout Master Panel Screen | Central checkout interface |
| 43 | `BatchIntervalSelectorScreen.js` | Mandatory Fixed-Interval Batch Scheduler Modal | 10:10, 14:14, 19:19, 22:22 time slots |
| 44 | `OnDemandOverrideScreen.js` | On-Demand Override Surcharge Warning Slip | Meter-zero shipping fee acceptance |

### Payment Methods:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 45 | `PaymentSheetGatewayScreen.js` | Risk-Mitigation Payment Sheet Gateway | Payment method selection |
| 46 | `MobileMoneyMpesaScreen.js` | Vodacom M-Pesa USSD Push Page | M-Pesa payment interface |
| 47 | `MobileMoneyTigopesaScreen.js` | Tigo Pesa Operational Ledger Page | Tigo payment interface |
| 48 | `MobileMoneyAirtelScreen.js` | Airtel Money Collection Portal | Airtel payment interface |
| 49 | `CardTokenizationScreen.js` | Secured Tokenized Card Vault Screen | Card encryption & storage |
| 50 | `CashRiskSurchargeScreen.js` | Non-Member Cash on Delivery Risk Surcharge Matrix | COD safety fees calculation |

---

## Order Fulfillment & Delivery

### Order Processing & Distance Validation:

Once billing clears, coordinate logs are verified.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 51 | `HaversineValidatorScreen.js` | Haversine Server Distance Validator Screen | Distance calculation & verification |
| 52 | `OrderDispatchedGatewayScreen.js` | Live Order Dispatched Gateway Broker Screen | Order dispatch confirmation |

### Real-Time Tracking:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 53 | `OrderTimelineScreen.js` | Real-Time Order Status Timeline Screen | Active kitchen milestone tracking |
| 54 | `ActiveMapTrackerScreen.js` | Active Map Rider Tracker Overlay | Live courier vehicle tracking |

### Delivery & Verification:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 55 | `DeliveryHandshakeScreen.js` | Secure Delivery Verification Handshake PIN Screen | Receipt signature processing |
| 56 | `InescapableFeedbackLockScreen.js` | Inescapable Post-Handoff Feedback Access Lock Screen | Metric review submission lock |

### Post-Order Operations:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 57 | `KitchenReceiptPrinterScreen.js` | Local Bluetooth Thermal PDF Receipt Print Screen | Native receipt printing |
| 58 | `RefundDegradationScreen.js` | Post-Acceptance Time-Decay Refund Degradation Terminal | Refund calculation based on time |
| 59 | `PastOrderLedgerScreen.js` | Past Order Ledger Archive Screen | Historical transaction records |

---

## Account Management & Settings

### Account Hub & Profile Management:

Historical transaction records serve as an access point to the **Account Hub Settings Console Screen**.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 60 | `AccountHubScreen.js` | Account Hub Settings Console Screen | Main settings console |
| 61 | `ProfileEditorScreen.js` | User Profile Editor Screen | Profile information management |
| 62 | `MembershipSubscriptionScreen.js` | Membership Subscription Theme Configurator Screen | Premium tier selection |
| 63 | `LanguageConfigScreen.js` | Bilingual Language Selection Panel | Translation configuration |
| 64 | `CurrencyScreen.js` | Currency Converter Screen | Billing currency selection |

### Wallet & Payment Management:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 65 | `PaymentVaultManagerScreen.js` | Payment Vault Manager Screen | Saved card token management |
| 66 | `NotificationSetupScreen.js` | Notification Setup Screen | Firebase alert level adjustment |
| 67 | `SystemActivityLogsScreen.js` | System Activity Logs History Screen | Data change history |
| 68 | `ReferralsLedgerScreen.js` | Referrals Ledger Invitation Tracking Screen | Promo invite code management |

### Loyalty & Engagement:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 69 | `GamifiedLoyaltyScreen.js` | Gamified Loyalty Points Matrix Screen | Engagement perks & points |

---

## Support & Help

Customer service requests are centralized through the **Help Center Hub Service Desk**.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 70 | `HelpCenterHubScreen.js` | Help Center Hub Service Desk | Support portal entry point |
| 71 | `SupportTicketScreen.js` | Support Ticket Incident Reporting Screen | Issue ticket creation |
| 72 | `FAQKnowledgeScreen.js` | FAQ Knowledge Database Document Reader Screen | Searchable FAQ database |
| 73 | `LiveChatSupportScreen.js` | Websocket Live Chat Support Screen | Real-time customer support |

---

## System Maintenance

### Device & Cache Management:

System tuning uses specialized maintenance screens.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 74 | `DiagnosticTestingScreen.js` | Diagnostic Testing Screen | Device GPS & hardware checks |
| 75 | `LocalCacheCleanerScreen.js` | Local Cache Cleaner Screen | Device memory cleanup |
| 76 | `FeedbackHistoryScreen.js` | Feedback History List Screen | Previous submission review |
| 77 | `SavedAddressesScreen.js` | Saved Addresses Notebook Container | Delivery address management |

### Account Closure & Legal:

Irreversible account changes and legal information.

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 78 | `DeactivateAccountScreen.js` | Deactivate Account Data-Wiping Screen | Permanent account deletion |
| 79 | `MarketplaceTermsScreen.js` | Marketplace Terms Regulatory Policy Sheet | Platform terms & policies |
| 80 | `CorporateContractScreen.js` | Corporate Contract Ledger Screen | B2B contract information |

### Session Termination:

| # | Screen File | Display Name | Purpose |
|---|---|---|---|
| 81 | `EcosystemSignoutSplashScreen.js` | Ecosystem Signout Splash Animation Screen | Session cleanup & logout |

---

## User Journey Summary

### Critical Path (Fast Track - ~45 seconds):
1. Welcome → Language → Auth → Success → Home → Discovery → Vendor → cart → Checkout → Confirm

### Typical Customer Path (8-15 minutes):
1. Onboarding → Registration → KYC → Home
2. Browse → Filter → Discover Vendors
3. Select Merchant → Browse Menu → Add Items
4. Review cart → Apply Coupon → Checkout
5. Select Payment → Confirm → Track Order
6. Rate & Review → Complete

### Account Management Path:
- Home → Account Hub → Settings/Preferences → Updates

---

## Flow Characteristics

### Entry Points:
- **Cold Start:** Welcome Splash Gateway
- **Return User:** Authentication Hub → Home
- **Deep Link:** Any screen via app-specific URL routing

### Exit Points:
- Ecosystem Signout Splash Animation Screen (logout)
- Order Completion → Home (loop back)
- Account Deactivation (permanent exit)

### Branching Points:
- Language Selection (Swahili/English)
- Authentication Method (Biometric/OTP)
- Recovery Path (Email/Security Questions)
- Payment Method (Mobile Money/Card/COD)
- Time Slot Selection (Scheduled/On-Demand)
- Discovery View (List/Grid/Map/Hero)

---

## Technical Implementation Notes

- **Total Screens:** 80 JavaScript files
- **Navigation Type:** React Navigation with custom modals
- **State Management:** Context-based (AppContext.js)
- **Screens Location:** `/customer-app/src/screens/`
- **Components Location:** `/customer-app/src/components/`
- **Navigation Stacks:** 
  - AuthNavigator (Screens 1-19)
  - MarketNavigator (Screens 20-39)
  - LogisticsNavigator (Screens 40-59)
  - SocialNavigator (Account Management)
  - RootNavigator (Main routing orchestrator)

---

## Performance Considerations

- All screens are lazy-loaded via React Navigation
- Image assets cached via local storage
- Geolocation requests optimized to reduce battery drain
- Payment screens encrypted end-to-end
- Chat support uses WebSocket for real-time updates

---

**Document Status:** Complete ✅  
**Last Verified:** May 22, 2026  
**Author:** System Architecture Team
