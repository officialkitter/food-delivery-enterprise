import React, { useState, useRef, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  FlatList, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  Image, 
  Dimensions,
  Animated
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { CustomIcon } from '../components/CustomIcon';

const { width } = Dimensions.get('window');

const forumTranslations = {
  en: {
    title: 'COMMUNITY HUB',
    placeholder: 'Share a food experience or ask wauzaji...',
    onlineUsers: 'Active Online',
    adminBadge: 'SYSTEM ADMIN',
    vendorBadge: 'VERIFIED MWANZAJI',
    memberBadge: 'MEMBER',
    toastSent: 'Message broadcasted live to Port 5001',
    anonymousLabel: 'Mteja Anonymous'
  },
  sw: {
    title: 'BARAZA LA JAMII',
    placeholder: 'Shiriki uzoefu wa chakula au uliza wauzaji...',
    onlineUsers: 'Wapo Mtandaoni',
    adminBadge: 'MSIMAMIZI WA MFUMO',
    vendorBadge: 'MWANZAJI ALIYETHIBITISHWA',
    memberBadge: 'MWANACHAMA',
    toastSent: 'Ujumbe umerushwa mubashara Port 5001',
    anonymousLabel: 'Mteja Ficha Jina'
  }
};

const MOCK_FORUM_CHANNELS = [
  { id: 'ch1', nameEn: '#DarFoodies', nameSw: '#WanyamaChomaDar' },
  { id: 'ch2', nameEn: '#ZanzibarSpices', nameSw: '#ViungoZanzibar' },
  { id: 'ch3', nameEn: '#LogisticsUpdates', nameSw: '#TaarifaZaUwasilishaji' }
];

const INITIAL_MOCK_MESSAGES = [
  {
    id: 'msg1',
    senderName: 'Admin Elimu',
    senderRole: 'admin',
    tier: 'PRESIDENTIAL',
    messageText: 'Karibuni kwenye uboreshaji mpya wa WorldSurprise! Batch deliveries are rolling out smoothly across Posta and Mikocheni nodes right now.',
    timestamp: '21:14',
    likes: 14,
    userHasLiked: false,
    avatar: 'https://unsplash.com'
  },
  {
    id: 'msg2',
    senderName: 'Mamboz BBQ Kitchen',
    senderRole: 'merchant',
    tier: 'GOLD',
    messageText: 'Fresh batch of Kuku Choma going into the oven for the 22:22 distribution wave! Secure your slots before the server router gates lock down.',
    timestamp: '21:18',
    likes: 29,
    userHasLiked: true,
    avatar: 'https://unsplash.com'
  },
  {
    id: 'msg3',
    senderName: 'Juma J.',
    senderRole: 'customer',
    tier: 'DIAMOND_ELITE',
    messageText: 'Just tested the Diamond Elite absolute zero-fee bypass on my multi-vendor checkout. Absolute game-changer for high-volume ordering in town.',
    timestamp: '21:20',
    likes: 5,
    userHasLiked: false,
    avatar: 'https://unsplash.com'
  }
];

export default function CommunitySharingForumScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { language, activeTheme, activeTier } = useApp();
  
  const lang = language === 'sw' ? 'sw' : 'en';
  const t = forumTranslations[lang];

  const [activeChannel, setActiveChannel] = useState('ch1');
  const [messages, setMessages] = useState(INITIAL_MOCK_MESSAGES);
  const [typedText, setTypedText] = useState('');
  
  const listRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const handleSendMessage = () => {
    if (!typedText.trim()) return;

    const newPayload = {
      id: `usermsg_${Date.now()}`,
      senderName: 'Wewe (You)',
      senderRole: 'customer',
      tier: activeTier,
      messageText: typedText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      likes: 0,
      userHasLiked: false,
      avatar: 'https://unsplash.com'
    };

    setMessages(prev => [...prev, newPayload]);
    setTypedText('');
    
    // Simulate automated platform reaction lag smoothly
    setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleToggleLike = (id) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === id) {
        return {
          ...msg,
          userHasLiked: !msg.userHasLiked,
          likes: msg.userHasLiked ? msg.likes - 1 : msg.likes + 1
        };
      }
      return msg;
    }));
  };

  const renderRoleBadge = (role, tier) => {
    let badgeText = t.memberBadge;
    let badgeColor = activeTheme.primary;

    if (role === 'admin') {
      badgeText = t.adminBadge;
      badgeColor = '#D62246';
    } else if (role === 'merchant') {
      badgeText = t.vendorBadge;
      badgeColor = '#C5A059';
    } else {
      badgeText = `${tier} ${t.memberBadge}`;
    }

    return (
      <View style={[styles.roleBadgeContainer, { backgroundColor: badgeColor + '15' }]}>
        <Text style={[styles.roleBadgeText, { color: badgeColor }]}>{badgeText}</Text>
      </View>
    );
  };

  const renderMessageCard = ({ item }) => {
    const isSystemAdmin = item.senderRole === 'admin';
    const cardBorderColor = isSystemAdmin ? '#D62246' : activeTheme.border;

    return (
      <View style={[
        styles.messageBubbleCard, 
        { 
          backgroundColor: activeTheme.surface, 
          borderColor: cardBorderColor 
        }
      ]}>
        {/* Header Metadata Container Layer */}
        <View style={styles.messageHeaderRow}>
          <Image source={{ uri: item.avatar }} style={styles.userAvatarFrame} />
          
          
            <Text style={[styles.senderNameText, { color: activeTheme.text }]}>{item.senderName}</Text>
            {renderRoleBadge(item.senderRole, item.tier)}
          </View>

          <Text style={[styles.timeText, { color: activeTheme.muted }]}>{item.timestamp}</Text>
        </View>

        {/* Content Box */}
        <View style={styles.contentTextContainer}>
          <Text style={[styles.bodyMessageText, { color: activeTheme.text }]}>{item.messageText}</Text>
        </View>

        {/* Action Interaction Controls Line */}
        <View style={[styles.cardActionLine, { borderTopColor: activeTheme.border + '50' }]}>
          <TouchableOpacity 
            style={styles.interactionActionButton} 
            activeOpacity={0.7}
            onPress={() => handleToggleLike(item.id)}
          >
            <CustomIcon 
              name={item.userHasLiked ? "favorite-filled" : "favorite"} 
              size={16} 
              color={item.userHasLiked ? "#D62246" : activeTheme.muted} 
            />
            <Text style={[
              styles.interactionCounterText, 
              { color: item.userHasLiked ? "#D62246" : activeTheme.text }
            ]}>
              {item.likes}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.interactionActionButton} activeOpacity={0.7}>
            <CustomIcon name="review" size={16} color={activeTheme.muted} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Top Professional App Bar Header Component */}
      <View style={[
        styles.topForumHeader, 
        { 
          paddingTop: Math.max(insets.top, 12), 
          backgroundColor: activeTheme.background, 
          borderBottomColor: activeTheme.border 
        }
      ]}>
        <View style={styles.headerTitleLine}>
          <TouchableOpacity 
            style={styles.backTouchTarget} 
            onPress={() => navigation.navigate('MainPage')}
          >
            <CustomIcon name="chevron-down" size={18} color={activeTheme.text} style={styles.rotateBackIcon} />
          </TouchableOpacity>
          
          <Text style={[styles.forumTitleText, { color: activeTheme.text }]}>{t.title}</Text>
          
          <View style={styles.activeUsersIndicatorBlock}>
            <View style={styles.greenPulseDot} />
            <Text style={[styles.onlineCountText, { color: activeTheme.muted }]}>142</Text>
          </View>
        </View>

        {/* Dynamic Channel Switching Matrix Slider Line */}
        <View style={styles.channelsTabSliderRow}>
          {MOCK_FORUM_CHANNELS.map((channel) => {
            const isSelected = activeChannel === channel.id;
            return (
              <TouchableOpacity
                key={channel.id}
                style={[
                  styles.channelTabButton,
                  isSelected && { backgroundColor: activeTheme.primary, borderColor: activeTheme.primary }
                ]}
                onPress={() => setActiveChannel(channel.id)}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.channelButtonLabelText,
                  { color: isSelected ? activeTheme.background : activeTheme.text }
                ]}>
                  {lang === 'en' ? channel.nameEn : channel.nameSw}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Main Chat Streams Canvas */}
      <FlatList
        ref={listRef}
        data={messages}
        renderItem={renderMessageCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.messagesScrollListPadding}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
      />

      {/* Reactive Message Input Command Console Tray */}
      <View style={[
        styles.inputTerminalTray, 
        { 
          paddingBottom: Math.max(insets.bottom, 12), 
          backgroundColor: activeTheme.background,
          borderTopColor: activeTheme.border
        }
      ]}>
        <View style={[styles.textInputInteractiveBox, { backgroundColor: activeTheme.surface }]}>
          <TextInput
            style={[styles.nativeInputEngine, { color: activeTheme.text }]}
            placeholder={t.placeholder}
            placeholderTextColor={activeTheme.muted}
            value={typedText}
            onChangeText={setTypedText}
            multiline
            maxLength={300}
          />
          
          <TouchableOpacity 
            style={[
              styles.dispatchMessageButton, 
              { backgroundColor: typedText.trim() ? activeTheme.primary : activeTheme.muted }
            ]}
            onPress={handleSendMessage}
            disabled={!typedText.trim()}
            activeOpacity={0.8}
          >
            <CustomIcon name="plus" size={14} color={activeTheme.background} style={styles.rotateSendIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFFFFF' 
  },
  topForumHeader: { 
    paddingHorizontal: 16, 
    borderBottomWidth: 1, 
    paddingBottom: 10 
  },
  headerTitleLine: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    height: 40 
  },
  backTouchTarget: { 
    width: 36, 
    height: 36, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  rotateBackIcon: { 
    transform: [{ rotate: '90deg' }] 
  },
  forumTitleText: { 
    fontSize: 15, 
    fontWeight: '800', 
    letterSpacing: 0.5 
  },
  activeUsersIndicatorBlock: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F2F2F7', 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 12 
  },
  greenPulseDot: { 
    width: 6, 
    height: 6, 
    borderRadius: 3, 
    backgroundColor: '#34C759', 
    marginRight: 6 
  },
  onlineCountText: { 
    fontSize: 11, 
    fontWeight: '700' 
  },
  channelsTabSliderRow: { 
    flexDirection: 'row', 
    marginTop: 12, 
    paddingBottom: 4 
  },
  channelTabButton: { 
    paddingHorizontal: 14, 
    paddingVertical: 6, 
    borderRadius: 16, 
    borderWidth: 1, 
    borderColor: '#E5E5EA', 
    marginRight: 8, 
    backgroundColor: '#F2F2F7' 
  },
  channelButtonLabelText: { 
    fontSize: 12, 
    fontWeight: '700' 
  },
  messagesScrollListPadding: { 
    padding: 16, 
    paddingBottom: 90 
  },
  messageBubbleCard: { 
    borderRadius: 16, 
    borderWidth: 1, 
    padding: 14, 
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  messageHeaderRow: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  userAvatarFrame: { 
    width: 38, 
    height: 38, 
    borderRadius: 19, 
    backgroundColor: '#E5E5EA' 
  },
  senderIdentityBlock: { 
    flex: 1, 
    marginLeft: 10, 
    justifyContent: 'center' 
  },
  senderNameText: { 
    fontSize: 13, 
    fontWeight: '700' 
  },
  roleBadgeContainer: { 
    alignSelf: 'flex-start', 
    paddingHorizontal: 6, 
    paddingVertical: 2, 
    borderRadius: 6, 
    marginTop: 2 
  },
  roleBadgeText: { 
    fontSize: 8, 
    fontWeight: '800', 
    letterSpacing: 0.3 
  },
  timeText: { 
    fontSize: 11, 
    fontWeight: '500' 
  },
  contentTextContainer: { 
    marginTop: 10, 
    paddingLeft: 2 
  },
  bodyMessageText: { 
    fontSize: 14, 
    lineHeight: 20, 
    fontWeight: '500' 
  },
  cardActionLine: { 
    flexDirection: 'row', 
    borderTopWidth: 1, 
    marginTop: 12, 
    paddingTop: 10, 
    alignItems: 'center' 
  },
  interactionActionButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginRight: 20 
  },
  interactionCounterText: { 
    fontSize: 12, 
    fontWeight: '600', 
    marginLeft: 6 
  },
  inputTerminalTray: { 
    position: 'absolute', 
    left: 0, 
    right: 0, 
    bottom: 0, 
    paddingHorizontal: 16, 
    paddingTop: 10, 
    borderTopWidth: 1 
  },
  textInputInteractiveBox: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderRadius: 22, 
    paddingHorizontal: 14, 
    paddingVertical: 6 
  },
  nativeInputEngine: { 
    flex: 1, 
    fontSize: 14, 
    maxHeight: 70, 
    paddingTop: 4, 
    paddingBottom: 4, 
    paddingLeft: 0, 
    paddingRight: 10 
  },
  dispatchMessageButton: { 
    width: 32, 
    height: 32, 
    borderRadius: 16, 
    alignItems: 'center', 
    justifyContent: 'center', 
    alignSelf: 'flex-end', 
    marginBottom: 2 
  },
  rotateSendIcon: { 
    transform: [{ rotate: '-45deg' }] 
  }
});
