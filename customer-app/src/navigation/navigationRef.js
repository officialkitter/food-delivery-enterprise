// src/navigation/navigationRef.js
import { createNavigationContainerRef } from '@react-navigation/native';
import {
  getComingSoonPayload,
  shouldAllowNavigation,
} from '../shared/navigation/featureFlags';

// Absolute root reference link object targeting your main container
export const navigationRef = createNavigationContainerRef();

/**
 * Executes a completely safe top-level cross-stack navigation route shift.
 * Automatically buffers commands if the navigation engine layer is deferred.
 */
export function navigateGlobal(name, params) {
  const nestedScreen = params && typeof params === 'object' ? params.screen : null;
  const guardRouteName = nestedScreen || name;
  const shouldAllow = shouldAllowNavigation({ routeName: guardRouteName });

  if (!shouldAllow) {
    const comingSoonPayload = getComingSoonPayload(guardRouteName);
    const fallbackTarget = {
      name: 'ComingSoon',
      params: {
        featureName: comingSoonPayload.featureName,
        description: comingSoonPayload.description,
      },
    };

    if (navigationRef.isReady()) {
      navigationRef.navigate(fallbackTarget.name, fallbackTarget.params);
      return;
    }

    setTimeout(() => {
      if (navigationRef.isReady()) {
        navigationRef.navigate(fallbackTarget.name, fallbackTarget.params);
      }
    }, 150);
    return;
  }

  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  } else {
    console.warn(`[Navigation Engine Warning] Deferring target dispatch to: ${name}. Re-queueing microtask.`);
    // Fallback queue handler: re-fire task on the next engine cycle tick once ready
    setTimeout(() => {
      if (navigationRef.isReady()) {
        navigationRef.navigate(name, params);
      } else {
        console.error(`[Navigation Engine Failure] Absolute navigation window timed out for target: ${name}`);
      }
    }, 150);
  }
}

/**
 * Resets the absolute layout navigation stack safely from any context endpoint
 */
export function resetGlobalStack(routeName, params = {}) {
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name: routeName, params }],
    });
  }
}
