// Pet Uncle - AI Response Card Component
// Displays structured AI response with all sections

import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AIResponseContent } from '../../types';
import { COLORS, SPACING, FONT_SIZES } from '../../constants';
import { Card } from '../common/Card';
import { Disclaimer } from '../common/Disclaimer';
import { EmergencyBanner } from '../common/EmergencyBanner';
import { ResponseSection } from './ResponseSection';

interface AIResponseCardProps {
  response: AIResponseContent;
  showDisclaimer?: boolean;
}

export function AIResponseCard({
  response,
  showDisclaimer = true,
}: AIResponseCardProps): React.ReactElement {
  const [emergencyDismissed, setEmergencyDismissed] = useState(false);

  return (
    <View style={styles.container}>
      {/* Emergency Banner */}
      {response.isEmergency && !emergencyDismissed && (
        <EmergencyBanner onDismiss={() => setEmergencyDismissed(true)} />
      )}

      <Card style={styles.card}>
        {/* Summary */}
        <View style={styles.summarySection}>
          <Text style={styles.assistantLabel}>🐾 Pet Uncle</Text>
          <Text style={styles.summaryText}>{response.summary}</Text>
        </View>

        {/* Clarifying Questions */}
        {response.questions.length > 0 && (
          <ResponseSection
            title="Questions to Consider"
            icon="❓"
            items={response.questions}
            variant="questions"
          />
        )}

        {/* Possible Causes */}
        {response.possibleCauses.length > 0 && (
          <ResponseSection
            title="Possible Causes"
            icon="🔍"
            items={response.possibleCauses}
            variant="causes"
          />
        )}

        {/* What To Do Now */}
        {response.whatToDoNow.length > 0 && (
          <ResponseSection
            title="What To Do Now"
            icon="✅"
            items={response.whatToDoNow}
            variant="actions"
          />
        )}

        {/* Red Flags */}
        {response.redFlags.length > 0 && (
          <ResponseSection
            title="Watch For These Red Flags"
            icon="⚠️"
            items={response.redFlags}
            variant="warnings"
          />
        )}

        {/* Disclaimer */}
        {showDisclaimer && <Disclaimer variant="compact" />}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  card: {
    backgroundColor: COLORS.surface,
  },
  summarySection: {
    marginBottom: SPACING.md,
  },
  assistantLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  summaryText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    lineHeight: FONT_SIZES.md * 1.5,
  },
});

export default AIResponseCard;
