// Pet Uncle - Emergency Banner Component
// Displays urgent warning for detected red-flag symptoms

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, EMERGENCY_BANNER_TEXT } from '../../constants';

interface EmergencyBannerProps {
  onDismiss?: () => void;
  showCallButton?: boolean;
}

export function EmergencyBanner({
  onDismiss,
  showCallButton = true,
}: EmergencyBannerProps): React.ReactElement {
  const handleEmergencyCall = (): void => {
    // In a real app, this could open a list of local emergency vet numbers
    Linking.openURL('tel:');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.icon}>⚠️</Text>
        <View style={styles.textContainer}>
          <Text style={styles.title}>URGENT - Seek Immediate Vet Care</Text>
          <Text style={styles.message}>{EMERGENCY_BANNER_TEXT}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        {showCallButton && (
          <TouchableOpacity
            style={styles.callButton}
            onPress={handleEmergencyCall}
            accessibilityLabel="Call emergency vet"
            accessibilityRole="button"
          >
            <Text style={styles.callButtonText}>📞 Call Vet</Text>
          </TouchableOpacity>
        )}
        {onDismiss && (
          <TouchableOpacity
            style={styles.dismissButton}
            onPress={onDismiss}
            accessibilityLabel="Dismiss warning"
            accessibilityRole="button"
          >
            <Text style={styles.dismissButtonText}>I Understand</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.emergency,
    borderRadius: 12,
    padding: SPACING.md,
    marginVertical: SPACING.sm,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  icon: {
    fontSize: 24,
    marginRight: SPACING.sm,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  message: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.sm,
    lineHeight: FONT_SIZES.sm * 1.5,
    opacity: 0.95,
  },
  actions: {
    flexDirection: 'row',
    marginTop: SPACING.md,
    gap: SPACING.sm,
  },
  callButton: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
  },
  callButtonText: {
    color: COLORS.emergency,
    fontWeight: '600',
    fontSize: FONT_SIZES.md,
  },
  dismissButton: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
  },
  dismissButtonText: {
    color: COLORS.surface,
    fontWeight: '600',
    fontSize: FONT_SIZES.md,
  },
});

export default EmergencyBanner;
