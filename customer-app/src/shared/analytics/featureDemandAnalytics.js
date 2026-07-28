export function trackFeatureDemandRequested(payload) {
  const eventPayload = {
    eventName: 'coming_soon_notify_me_tapped',
    featureKey: payload?.featureKey || 'UNKNOWN_FEATURE',
    featureName: payload?.featureName || 'Unknown Feature',
    routeName: payload?.routeName || null,
    sourceScreen: payload?.sourceScreen || null,
    requestedAt: new Date().toISOString(),
  };

  // Replace this transport with your production analytics SDK (Segment, Amplitude, Firebase, etc).
  console.log('[Analytics]', JSON.stringify(eventPayload));

  return Promise.resolve(eventPayload);
}
