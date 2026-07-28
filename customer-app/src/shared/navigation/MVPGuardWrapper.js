import React, { useCallback, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import ComingSoonModal from '../components/ComingSoonModal';
import {
  getComingSoonPayload,
  shouldAllowNavigation,
} from './featureFlags';
import { trackFeatureDemandRequested } from '../analytics/featureDemandAnalytics';

/**
 * Hook for safe MVP-first navigation.
 *
 * Usage:
 * const guard = useGuardedNavigation(navigation, 'AccountMain');
 * guard.guardedNavigate('SavedAddress');
 * guard.guardedFeaturePress({
 *   featureKey: 'LOYALTY_PROGRAM',
 *   featureName: 'Loyalty Rewards',
 *   description: 'Loyalty and rewards launch after MVP.',
 * });
 */
export function useMVPGuard(navigation, sourceScreen) {
  const [comingSoonState, setComingSoonState] = useState({
    visible: false,
    payload: getComingSoonPayload('Feature'),
  });

  const closeComingSoon = useCallback(() => {
    setComingSoonState((prev) => ({ ...prev, visible: false }));
  }, []);

  const openComingSoon = useCallback((routeName, overrides = {}) => {
    const payload = getComingSoonPayload(routeName, overrides);
    setComingSoonState({ visible: true, payload });
  }, []);

  const guardedNavigate = useCallback(
    (routeName, params = {}, overrides = {}) => {
      const shouldAllow = shouldAllowNavigation({
        routeName,
        featureKey: overrides.featureKey,
        modulePath: overrides.modulePath,
      });

      if (shouldAllow) {
        navigation.navigate(routeName, params);
        return true;
      }

      openComingSoon(routeName, overrides);
      return false;
    },
    [navigation, openComingSoon]
  );

  const guardedFeaturePress = useCallback(
    ({ featureKey, featureName, description }) => {
      const shouldAllow = shouldAllowNavigation({ featureKey });
      if (shouldAllow) return true;

      openComingSoon(featureName || 'Feature', {
        featureKey,
        featureName,
        description,
      });
      return false;
    },
    [openComingSoon]
  );

  const handleNotifyMe = useCallback(async () => {
    await trackFeatureDemandRequested({
      ...comingSoonState.payload,
      sourceScreen: sourceScreen || null,
    });
  }, [comingSoonState.payload, sourceScreen]);

  return useMemo(
    () => ({
      guardedNavigate,
      guardedFeaturePress,
      closeComingSoon,
      modalProps: {
        visible: comingSoonState.visible,
        featureName: comingSoonState.payload.featureName,
        description: comingSoonState.payload.description,
        onClose: closeComingSoon,
        onNotifyMe: handleNotifyMe,
      },
    }),
    [comingSoonState, closeComingSoon, guardedNavigate, guardedFeaturePress, handleNotifyMe]
  );
}

export const useGuardedNavigation = useMVPGuard;

export default function MVPGuardWrapper({ navigation, sourceScreen, children }) {
  const guard = useMVPGuard(navigation, sourceScreen);

  return (
    <>
      {children(guard)}
      <ComingSoonModal {...guard.modalProps} />
    </>
  );
}

MVPGuardWrapper.propTypes = {
  navigation: PropTypes.shape({
    navigate: PropTypes.func.isRequired,
  }).isRequired,
  sourceScreen: PropTypes.string,
  children: PropTypes.func.isRequired,
};

MVPGuardWrapper.defaultProps = {
  sourceScreen: '',
};
