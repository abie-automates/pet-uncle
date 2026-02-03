// Pet Uncle - Message List Component

import React, { useRef, useEffect } from 'react';
import { FlatList, View, StyleSheet, Text } from 'react-native';
import { Message } from '../../types';
import { MessageBubble } from './MessageBubble';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { COLORS, SPACING, FONT_SIZES } from '../../constants';

interface MessageListProps {
  messages: Message[];
  isLoading?: boolean;
}

export function MessageList({ messages, isLoading = false }: MessageListProps): React.ReactElement {
  const flatListRef = useRef<FlatList>(null);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages.length]);

  const renderItem = ({ item }: { item: Message }): React.ReactElement => (
    <MessageBubble message={item} />
  );

  const renderEmpty = (): React.ReactElement => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🐕</Text>
      <Text style={styles.emptyTitle}>Hello! I&apos;m Pet Uncle</Text>
      <Text style={styles.emptyText}>
        Capture a photo of your pet or describe their symptoms to get started.
      </Text>
      <View style={styles.suggestionContainer}>
        <Text style={styles.suggestionLabel}>Try asking about:</Text>
        <Text style={styles.suggestion}>• Skin issues or rashes</Text>
        <Text style={styles.suggestion}>• Eating or appetite changes</Text>
        <Text style={styles.suggestion}>• Behavioral concerns</Text>
        <Text style={styles.suggestion}>• General health questions</Text>
      </View>
    </View>
  );

  const renderFooter = (): React.ReactElement | null => {
    if (!isLoading) return null;
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner message="Analyzing..." size="small" />
      </View>
    );
  };

  return (
    <FlatList
      ref={flatListRef}
      data={messages}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={[
        styles.listContent,
        messages.length === 0 && styles.emptyListContent,
      ]}
      ListEmptyComponent={renderEmpty}
      ListFooterComponent={renderFooter}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingVertical: SPACING.md,
  },
  emptyListContent: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: FONT_SIZES.md * 1.5,
  },
  suggestionContainer: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    width: '100%',
  },
  suggestionLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  suggestion: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  loadingContainer: {
    paddingVertical: SPACING.md,
  },
});

export default MessageList;
