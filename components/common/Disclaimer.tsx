// Pet Uncle - Disclaimer Component
// Shows the mandatory disclaimer on all AI responses

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, DISCLAIMER_TEXT } from '../../constants';

interface DisclaimerProps {
  variant?: 'default' | 'compact';
}

export function Disclaimer({ variant = 'default' }: DisclaimerProps): React.ReactElement {
  return (
    <View style={[styles.container, variant === 'compact' && styles.compact]}>
      <Text style={styles.icon}>ℹ️</Text>
      <Text style={[styles.text, variant === 'compact' && styles.compactText]}>
        {DISCLAIMER_TEXT}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.background,
    borderRadius: 8,
    padding: SPACING.md,
    marginVertical: SPACING.sm,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  compact: {
    padding: SPACING.sm,
    marginVertical: SPACING.xs,
  },
  icon: {
    fontSize: FONT_SIZES.md,
    marginRight: SPACING.sm,
  },
  text: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: FONT_SIZES.sm * 1.5,
  },
  compactText: {
    fontSize: FONT_SIZES.xs,
  },
});

export default Disclaimer;
