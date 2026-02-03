// Pet Uncle - Message Bubble Component

import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Message, UserMessage, AssistantMessage } from '../../types';
import { COLORS, SPACING, FONT_SIZES } from '../../constants';
import { formatTime } from '../../utils';
import { AIResponseCard } from '../response/AIResponseCard';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps): React.ReactElement {
  if (message.role === 'user') {
    return <UserMessageBubble message={message} />;
  }
  return <AssistantMessageBubble message={message} />;
}

function UserMessageBubble({ message }: { message: UserMessage }): React.ReactElement {
  return (
    <View style={styles.userContainer}>
      <View style={styles.userBubble}>
        {message.image && (
          <Image source={{ uri: message.image.uri }} style={styles.attachedImage} resizeMode="cover" />
        )}
        {message.content && <Text style={styles.userText}>{message.content}</Text>}
      </View>
      <Text style={styles.timestamp}>{formatTime(message.timestamp)}</Text>
    </View>
  );
}

function AssistantMessageBubble({ message }: { message: AssistantMessage }): React.ReactElement {
  return (
    <View style={styles.assistantContainer}>
      <View style={styles.assistantBubble}>
        <AIResponseCard response={message.content} />
      </View>
      <Text style={[styles.timestamp, styles.assistantTimestamp]}>
        {formatTime(message.timestamp)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // User message styles
  userContainer: {
    alignItems: 'flex-end',
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  userBubble: {
    maxWidth: '80%',
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    borderBottomRightRadius: 4,
    padding: SPACING.md,
    overflow: 'hidden',
  },
  userText: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.md,
    lineHeight: FONT_SIZES.md * 1.4,
  },
  attachedImage: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginBottom: SPACING.sm,
  },
  // Assistant message styles
  assistantContainer: {
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  assistantBubble: {
    maxWidth: '95%',
  },
  // Common styles
  timestamp: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
  },
  assistantTimestamp: {
    marginLeft: SPACING.sm,
  },
});

export default MessageBubble;
