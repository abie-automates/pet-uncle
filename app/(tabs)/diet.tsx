// Pet Uncle - Diet Plan Screen

import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PetType, FreeDietGuidance } from '../../types';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { COLORS, SPACING, FONT_SIZES, FREE_DIET_TIPS } from '../../constants';

export default function DietScreen(): React.ReactElement {
  const insets = useSafeAreaInsets();
  const [selectedPet, setSelectedPet] = useState<PetType>('dog');

  const guidance: FreeDietGuidance = FREE_DIET_TIPS[selectedPet as 'dog' | 'cat'] || FREE_DIET_TIPS.dog;

  const handleGetCustomPlan = (): void => {
    Alert.alert(
      'Custom Diet Plan',
      'Get a personalized diet plan tailored to your pet\'s specific needs, age, weight, and health conditions.\n\nThis premium feature will be available soon!',
      [
        { text: 'Notify Me', onPress: () => Alert.alert('Coming Soon', 'We\'ll let you know when this feature is ready!') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + SPACING.lg }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Pet Type Selector */}
      <View style={styles.petSelector}>
        <TouchableOpacity
          style={[styles.petOption, selectedPet === 'dog' && styles.petOptionSelected]}
          onPress={() => setSelectedPet('dog')}
        >
          <Text style={styles.petEmoji}>🐕</Text>
          <Text style={[styles.petLabel, selectedPet === 'dog' && styles.petLabelSelected]}>
            Dog
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.petOption, selectedPet === 'cat' && styles.petOptionSelected]}
          onPress={() => setSelectedPet('cat')}
        >
          <Text style={styles.petEmoji}>🐈</Text>
          <Text style={[styles.petLabel, selectedPet === 'cat' && styles.petLabelSelected]}>
            Cat
          </Text>
        </TouchableOpacity>
      </View>

      {/* Free Diet Guidance */}
      <Text style={styles.sectionTitle}>Free Diet Guidance</Text>

      {/* General Tips */}
      <Card style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardIcon}>💡</Text>
          <Text style={styles.cardTitle}>General Tips</Text>
        </View>
        {guidance.generalTips.map((tip, index) => (
          <View key={index} style={styles.tipRow}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </Card>

      {/* Feeding Schedule */}
      <Card style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardIcon}>🕐</Text>
          <Text style={styles.cardTitle}>Feeding Schedule</Text>
        </View>
        <Text style={styles.scheduleText}>{guidance.feedingSchedule}</Text>
      </Card>

      {/* Recommended Foods */}
      <Card style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardIcon}>✅</Text>
          <Text style={styles.cardTitle}>Recommended Foods</Text>
        </View>
        {guidance.recommendedFoods.map((food, index) => (
          <View key={index} style={styles.tipRow}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>{food}</Text>
          </View>
        ))}
      </Card>

      {/* Foods to Avoid */}
      <Card style={[styles.card, styles.warningCard]}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardIcon}>⚠️</Text>
          <Text style={[styles.cardTitle, styles.warningTitle]}>Foods to Avoid</Text>
        </View>
        {guidance.foodsToAvoid.map((food, index) => (
          <View key={index} style={styles.tipRow}>
            <Text style={[styles.tipBullet, styles.warningBullet]}>•</Text>
            <Text style={styles.tipText}>{food}</Text>
          </View>
        ))}
      </Card>

      {/* Premium CTA */}
      <Card style={styles.premiumCard}>
        <View style={styles.premiumBadge}>
          <Text style={styles.premiumBadgeText}>PREMIUM</Text>
        </View>
        <Text style={styles.premiumTitle}>Get a Custom Diet Plan</Text>
        <Text style={styles.premiumDescription}>
          Receive a personalized nutrition plan based on your pet&apos;s:
        </Text>
        <View style={styles.premiumFeatures}>
          <Text style={styles.premiumFeature}>• Age and life stage</Text>
          <Text style={styles.premiumFeature}>• Weight and body condition</Text>
          <Text style={styles.premiumFeature}>• Health conditions</Text>
          <Text style={styles.premiumFeature}>• Activity level</Text>
          <Text style={styles.premiumFeature}>• Food preferences</Text>
        </View>
        <Button
          title="Get Custom Plan"
          onPress={handleGetCustomPlan}
          variant="secondary"
          size="large"
          style={styles.premiumButton}
        />
      </Card>

      {/* Disclaimer */}
      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          These are general guidelines. Always consult your veterinarian for specific dietary
          recommendations for your pet.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
  },
  petSelector: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  petOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.md,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  petOptionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(74, 144, 217, 0.1)',
  },
  petEmoji: {
    fontSize: 24,
    marginRight: SPACING.sm,
  },
  petLabel: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  petLabelSelected: {
    color: COLORS.primary,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  card: {
    marginBottom: SPACING.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  cardIcon: {
    fontSize: 20,
    marginRight: SPACING.sm,
  },
  cardTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
  tipBullet: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
    marginRight: SPACING.sm,
    marginTop: -2,
  },
  tipText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    lineHeight: FONT_SIZES.sm * 1.5,
  },
  scheduleText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    lineHeight: FONT_SIZES.sm * 1.5,
  },
  warningCard: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.warning,
  },
  warningTitle: {
    color: COLORS.warning,
  },
  warningBullet: {
    color: COLORS.warning,
  },
  premiumCard: {
    backgroundColor: COLORS.secondary,
    marginTop: SPACING.md,
    marginBottom: SPACING.md,
  },
  premiumBadge: {
    backgroundColor: COLORS.surface,
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 4,
    marginBottom: SPACING.sm,
  },
  premiumBadgeText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.secondary,
  },
  premiumTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.surface,
    marginBottom: SPACING.xs,
  },
  premiumDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.surface,
    opacity: 0.9,
    marginBottom: SPACING.sm,
  },
  premiumFeatures: {
    marginBottom: SPACING.md,
  },
  premiumFeature: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.surface,
    marginBottom: SPACING.xs,
  },
  premiumButton: {
    backgroundColor: COLORS.surface,
  },
  disclaimer: {
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  disclaimerText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: FONT_SIZES.xs * 1.5,
  },
});
