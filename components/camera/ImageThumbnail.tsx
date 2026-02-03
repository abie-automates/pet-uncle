// Pet Uncle - Image Thumbnail Component

import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { ImageAttachment } from '../../types';
import { COLORS, SPACING } from '../../constants';

interface ImageThumbnailProps {
  image: ImageAttachment;
  onRemove?: () => void;
  size?: 'small' | 'medium' | 'large';
}

export function ImageThumbnail({
  image,
  onRemove,
  size = 'medium',
}: ImageThumbnailProps): React.ReactElement {
  const dimensions = {
    small: 60,
    medium: 80,
    large: 120,
  };

  const dim = dimensions[size];

  return (
    <View style={[styles.container, { width: dim, height: dim }]}>
      <Image source={{ uri: image.uri }} style={styles.image} resizeMode="cover" />
      {onRemove && (
        <TouchableOpacity
          style={styles.removeButton}
          onPress={onRemove}
          accessibilityLabel="Remove image"
          accessibilityRole="button"
        >
          <Text style={styles.removeButtonText}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.border,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  removeButton: {
    position: 'absolute',
    top: SPACING.xs,
    right: SPACING.xs,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    color: COLORS.surface,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ImageThumbnail;
