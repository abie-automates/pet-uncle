// Pet Uncle - Home Screen (Camera + Chat)

import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ImageAttachment } from '../../types';
import { useConversation } from '../../hooks/useConversation';
import { CameraView } from '../../components/camera/CameraView';
import { MessageList } from '../../components/chat/MessageList';
import { ChatInput } from '../../components/chat/ChatInput';
import { COLORS } from '../../constants';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const CAMERA_HEIGHT = SCREEN_HEIGHT * 0.4;

type ViewMode = 'camera' | 'chat';

export default function HomeScreen(): React.ReactElement {
  const [viewMode, setViewMode] = useState<ViewMode>('chat');
  const [capturedImage, setCapturedImage] = useState<ImageAttachment | null>(null);
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const {
    messages,
    isLoading,
    sendMessage,
    startNewConversation,
  } = useConversation();

  const handleCapture = useCallback((image: ImageAttachment): void => {
    setCapturedImage(image);
    setViewMode('chat');
  }, []);

  const handleSend = useCallback(
    async (text: string, image?: ImageAttachment): Promise<void> => {
      await sendMessage(text, image);
      setCapturedImage(null);
    },
    [sendMessage]
  );

  const handleCameraPress = useCallback((): void => {
    if (viewMode === 'camera') {
      setViewMode('chat');
    } else {
      setViewMode('camera');
    }
  }, [viewMode]);

  const handleRemoveImage = useCallback((): void => {
    setCapturedImage(null);
  }, []);

  // Start new conversation if none exists
  React.useEffect(() => {
    if (messages.length === 0) {
      startNewConversation();
    }
  }, []);

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      {/* Camera View (when in camera mode) */}
      {viewMode === 'camera' && (
        <View style={styles.cameraContainer}>
          <CameraView onCapture={handleCapture} />
        </View>
      )}

      {/* Chat View */}
      <View style={[styles.chatContainer, viewMode === 'camera' && styles.chatContainerWithCamera]}>
        <MessageList messages={messages} isLoading={isLoading} />
        <ChatInput
          onSend={handleSend}
          onCameraPress={handleCameraPress}
          capturedImage={capturedImage}
          onRemoveImage={handleRemoveImage}
          isLoading={isLoading}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  cameraContainer: {
    height: CAMERA_HEIGHT,
  },
  chatContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  chatContainerWithCamera: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    overflow: 'hidden',
  },
});
