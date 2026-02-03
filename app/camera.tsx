// Pet Uncle - Camera Modal Screen

import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CameraView } from '../components/camera/CameraView';
import { ImageAttachment } from '../types';
import { COLORS, SPACING, FONT_SIZES } from '../constants';

export default function CameraScreen(): React.ReactElement {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleCapture = (image: ImageAttachment): void => {
    // In a full implementation, this would pass the image back to the home screen
    // For now, we'll just go back
    router.back();
  };

  const handleClose = (): void => {
    router.back();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={handleClose}
          accessibilityLabel="Close camera"
          accessibilityRole="button"
        >
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Capture Photo</Text>
        <View style={styles.placeholder} />
      </View>

      <CameraView onCapture={handleCapture} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.text,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    color: COLORS.surface,
    fontSize: 18,
    fontWeight: '600',
  },
  headerTitle: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
  },
  placeholder: {
    width: 40,
  },
});
