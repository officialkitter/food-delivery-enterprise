import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import PropTypes from 'prop-types';
import { useThemeStore } from '../../context/ThemeStore';

export default function ComingSoonModal({
  visible,
  featureName,
  description,
  onClose,
  onNotifyMe,
}) {
  const themeStore = useThemeStore() || {};
  const currentTheme = themeStore.currentTheme || {
    surface: '#FFFFFF',
    border: '#E2E8F0',
    text: '#111827',
    muted: '#6B7280',
    primary: '#D62246',
    background: '#FFFFFF',
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const cardScale = useRef(new Animated.Value(0.92)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const successScale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (!visible) {
      setIsSubmitting(false);
      setShowSuccess(false);
      cardScale.setValue(0.92);
      cardOpacity.setValue(0);
      successScale.setValue(0.8);
      return;
    }

    Animated.parallel([
      Animated.spring(cardScale, {
        toValue: 1,
        friction: 7,
        tension: 90,
        useNativeDriver: true,
      }),
      Animated.timing(cardOpacity, {
        toValue: 1,
        duration: 240,
        useNativeDriver: true,
      }),
    ]).start();
  }, [visible, cardOpacity, cardScale, successScale]);

  const handleNotify = async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onNotifyMe?.();
      setShowSuccess(true);
      Animated.spring(successScale, {
        toValue: 1,
        friction: 5,
        tension: 120,
        useNativeDriver: true,
      }).start();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlayRoot}>
        <Pressable style={styles.overlayTapLayer} onPress={onClose} />

        <Animated.View
          style={[
            styles.modalCard,
            {
              backgroundColor: currentTheme.surface,
              borderColor: currentTheme.border,
              transform: [{ scale: cardScale }],
              opacity: cardOpacity,
            },
          ]}
        >
          <Text style={[styles.pill, { color: currentTheme.primary }]}>Coming Soon</Text>
          <Text style={[styles.title, { color: currentTheme.text }]}>{featureName}</Text>
          <Text style={[styles.description, { color: currentTheme.muted }]}>{description}</Text>

          {!showSuccess ? (
            <TouchableOpacity
              style={[styles.primaryAction, { backgroundColor: currentTheme.primary }]}
              activeOpacity={0.85}
              onPress={handleNotify}
              disabled={isSubmitting}
            >
              <Text style={[styles.primaryActionText, { color: currentTheme.background }]}>Notify Me / Join Waitlist</Text>
            </TouchableOpacity>
          ) : (
            <Animated.View
              style={[
                styles.successBadge,
                {
                  borderColor: currentTheme.primary,
                  transform: [{ scale: successScale }],
                },
              ]}
            >
              <Text style={[styles.successText, { color: currentTheme.primary }]}>Success! You're on the waitlist.</Text>
            </Animated.View>
          )}

          <Text style={[styles.hintText, { color: currentTheme.muted }]}>We’ll notify you when this premium capability is ready for your team.</Text>

          <TouchableOpacity style={styles.secondaryAction} onPress={onClose}>
            <Text style={[styles.secondaryActionText, { color: currentTheme.text }]}>Maybe later</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

ComingSoonModal.propTypes = {
  visible: PropTypes.bool,
  featureName: PropTypes.string,
  description: PropTypes.string,
  onClose: PropTypes.func,
  onNotifyMe: PropTypes.func,
};

ComingSoonModal.defaultProps = {
  visible: false,
  featureName: 'Feature',
  description: 'This feature is planned for a post-MVP enterprise release.',
  onClose: () => {},
  onNotifyMe: async () => {},
};

const styles = StyleSheet.create({
  overlayRoot: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(7, 10, 19, 0.56)',
  },
  overlayTapLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  modalCard: {
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 26,
    paddingBottom: 18,
    shadowColor: '#000000',
    shadowOpacity: 0.24,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 14 },
    elevation: 12,
  },
  pill: {
    alignSelf: 'flex-start',
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: 11,
    fontWeight: '900',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '900',
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 22,
  },
  primaryAction: {
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  primaryActionText: {
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  hintText: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 14,
  },
  successBadge: {
    minHeight: 52,
    borderRadius: 26,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(214, 34, 70, 0.08)',
    marginBottom: 14,
    paddingHorizontal: 16,
  },
  successText: {
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryAction: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
  },
  secondaryActionText: {
    fontSize: 14,
    fontWeight: '700',
    opacity: 0.9,
  },
});
