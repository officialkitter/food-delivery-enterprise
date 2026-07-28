import { isFeatureEnabled } from '../constants/featureFlags';

/**
 * Centralized feature-gate navigator helper.
 * Routes disabled features to a polished Coming Soon screen.
 */
export function openFeatureOrComingSoon(navigation, featureKey, targetRoute, params, comingSoonMeta) {
  if (isFeatureEnabled(featureKey)) {
    navigation.navigate(targetRoute, params || {});
    return;
  }

  navigation.navigate('ComingSoon', {
    featureName: comingSoonMeta?.featureName || 'Feature',
    description:
      comingSoonMeta?.description ||
      'This feature is currently in rollout planning and will be available in a future release.',
  });
}
