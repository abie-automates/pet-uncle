// Pet Uncle - Chat Input Component

import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES } from '../../constants';
import { ImageAttachment } from '../../types';
import { ImageThumbnail } from '../camera/ImageThumbnail';

interface ChatInputProps {
  onSend: (text: string, image?: ImageAttachment) => void;
  onCameraPress: () => void;
  capturedImage?: ImageAttachment | null;
  onRemoveImage?: () => void;
  isLoading?: boolean;
  placeholder?: string;
}

export function ChatInput({
  onSend,
  onCameraPress,
  capturedImage,
  onRemoveImage,
  isLoading = false,
  placeholder = 'Describe your pet\'s symptoms...',
}: ChatInputProps): React.ReactElement {
  const [text, setText] = useState('');

  const handleSend = (): void => {
    const trimmedText = text.trim();
    if (trimmedText || capturedImage) {
      onSend(trimmedText, capturedImage || undefined);
      setText('');
    }
  };

  const canSend = (text.trim().length > 0 || !!capturedImage) && !isLoading;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <View style={styles.container}>
        {/* Image preview */}
        {capturedImage && (
          <View style={styles.imagePreview}>
            <ImageThumbnail image={capturedImage} onRemove={onRemoveImage} size="small" />
            <Text style={styles.imageHint}>Image attached - add a description if needed</Text>
          </View>
        )}

        {/* Input row */}
        <View style={styles.inputRow}>
          <TouchableOpacity
            style={styles.cameraButton}
            onPress={onCameraPress}
            disabled={isLoading}
            accessibilityLabel="Open camera"
            accessibilityRole="button"
          >
            <Text style={styles.cameraIcon}>📷</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder={placeholder}
            placeholderTextColor={COLORS.textLight}
            multiline
            maxLength={1000}
            editable={!isLoading}
            accessibilityLabel="Message input"
          />

          <TouchableOpacity
            style={[styles.sendButton, !canSend && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!canSend}
            accessibilityLabel="Send message"
            accessibilityRole="button"
          >
            <Text style={[styles.sendIcon, !canSend && styles.sendIconDisabled]}>
              {isLoading ? '⏳' : '➤'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  imagePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  imageHint: {
    flex: 1,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: SPACING.sm,
  },
  cameraButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraIcon: {
    fontSize: 22,
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    backgroundColor: COLORS.background,
    borderRadius: 22,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: COLORS.disabled,
  },
  sendIcon: {
    fontSize: 20,
    color: COLORS.surface,
  },
  sendIconDisabled: {
    color: COLORS.textLight,
  },
});

export default ChatInput;
