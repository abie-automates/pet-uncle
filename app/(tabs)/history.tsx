// Pet Uncle - History Screen

import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Conversation } from '../../types';
import { useHistory } from '../../hooks/useHistory';
import { Card } from '../../components/common/Card';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { COLORS, SPACING, FONT_SIZES } from '../../constants';
import { formatDate, truncateText } from '../../utils';

export default function HistoryScreen(): React.ReactElement {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { conversations, isLoading, error, refresh, deleteConversation } = useHistory();

  const handleConversationPress = useCallback((conversation: Conversation): void => {
    // In a full app, this would navigate to a conversation detail screen
    Alert.alert(
      conversation.title,
      `${conversation.messages.length} messages\n\nThis would open the full conversation view.`,
      [{ text: 'OK' }]
    );
  }, []);

  const handleDeletePress = useCallback(
    (conversation: Conversation): void => {
      Alert.alert(
        'Delete Conversation',
        'Are you sure you want to delete this conversation?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => deleteConversation(conversation.id),
          },
        ]
      );
    },
    [deleteConversation]
  );

  const renderItem = useCallback(
    ({ item }: { item: Conversation }): React.ReactElement => {
      const lastMessage = item.messages[item.messages.length - 1];
      const preview =
        lastMessage?.role === 'user'
          ? lastMessage.content || 'Photo shared'
          : lastMessage?.content?.summary || 'AI response';

      return (
        <TouchableOpacity
          onPress={() => handleConversationPress(item)}
          onLongPress={() => handleDeletePress(item)}
          activeOpacity={0.7}
        >
          <Card style={styles.conversationCard}>
            <View style={styles.conversationHeader}>
              <Text style={styles.conversationTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.conversationDate}>{formatDate(item.updatedAt)}</Text>
            </View>
            <Text style={styles.conversationPreview} numberOfLines={2}>
              {truncateText(preview, 100)}
            </Text>
            <View style={styles.conversationFooter}>
              <Text style={styles.messageCount}>
                {item.messages.length} {item.messages.length === 1 ? 'message' : 'messages'}
              </Text>
            </View>
          </Card>
        </TouchableOpacity>
      );
    },
    [handleConversationPress, handleDeletePress]
  );

  const renderEmpty = (): React.ReactElement => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📝</Text>
      <Text style={styles.emptyTitle}>No Conversations Yet</Text>
      <Text style={styles.emptyText}>
        Your past conversations with Pet Uncle will appear here. Start by asking a question on the
        Home screen!
      </Text>
    </View>
  );

  if (isLoading && conversations.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner message="Loading history..." />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <FlatList
        data={conversations}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          conversations.length === 0 && styles.emptyListContent,
        ]}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={refresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  emptyListContent: {
    flex: 1,
    justifyContent: 'center',
  },
  conversationCard: {
    marginBottom: 0,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  conversationTitle: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginRight: SPACING.sm,
  },
  conversationDate: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textLight,
  },
  conversationPreview: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: FONT_SIZES.sm * 1.4,
    marginBottom: SPACING.sm,
  },
  conversationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  messageCount: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textLight,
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
    lineHeight: FONT_SIZES.md * 1.5,
  },
  errorBanner: {
    position: 'absolute',
    bottom: SPACING.md,
    left: SPACING.md,
    right: SPACING.md,
    backgroundColor: COLORS.error,
    padding: SPACING.md,
    borderRadius: 8,
  },
  errorText: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
  },
});
