// Pet Uncle - Response Section Component
// Renders individual sections of AI response

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES } from '../../constants';

type SectionVariant = 'questions' | 'causes' | 'actions' | 'warnings';

interface ResponseSectionProps {
  title: string;
  icon: string;
  items: string[];
  variant: SectionVariant;
}

export function ResponseSection({
  title,
  icon,
  items,
  variant,
}: ResponseSectionProps): React.ReactElement {
  const variantStyles = getVariantStyles(variant);

  return (
    <View style={[styles.container, variantStyles.container]}>
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={[styles.title, variantStyles.title]}>{title}</Text>
      </View>
      <View style={styles.itemList}>
        {items.map((item, index) => (
          <View key={index} style={styles.itemRow}>
            <Text style={[styles.bullet, variantStyles.bullet]}>•</Text>
            <Text style={[styles.itemText, variantStyles.itemText]}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function getVariantStyles(variant: SectionVariant): {
  container: object;
  title: object;
  bullet: object;
  itemText: object;
} {
  switch (variant) {
    case 'warnings':
      return {
        container: {
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          borderLeftColor: COLORS.error,
        },
        title: { color: COLORS.error },
        bullet: { color: COLORS.error },
        itemText: { color: COLORS.text },
      };
    case 'actions':
      return {
        container: {
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          borderLeftColor: COLORS.success,
        },
        title: { color: COLORS.success },
        bullet: { color: COLORS.success },
        itemText: { color: COLORS.text },
      };
    case 'causes':
      return {
        container: {
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          borderLeftColor: COLORS.warning,
        },
        title: { color: COLORS.warning },
        bullet: { color: COLORS.warning },
        itemText: { color: COLORS.text },
      };
    case 'questions':
    default:
      return {
        container: {
          backgroundColor: 'rgba(74, 144, 217, 0.1)',
          borderLeftColor: COLORS.primary,
        },
        title: { color: COLORS.primary },
        bullet: { color: COLORS.primary },
        itemText: { color: COLORS.text },
      };
  }
}

const styles = StyleSheet.create({
  container: {
    marginTop: SPACING.md,
    padding: SPACING.md,
    borderRadius: 8,
    borderLeftWidth: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  icon: {
    fontSize: FONT_SIZES.md,
    marginRight: SPACING.xs,
  },
  title: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  itemList: {
    gap: SPACING.xs,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: FONT_SIZES.md,
    marginRight: SPACING.sm,
    marginTop: -2,
  },
  itemText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    lineHeight: FONT_SIZES.sm * 1.5,
  },
});

export default ResponseSection;
