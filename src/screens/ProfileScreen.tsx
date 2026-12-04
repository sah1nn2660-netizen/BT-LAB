import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from '../components/auth/AuthModal';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../constants/theme';

interface ProfileScreenProps {
  totalTasks: number;
  completedTasks: number;
  pomodoroSessions: number;
  onSyncNow?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  totalTasks,
  completedTasks,
  pomodoroSessions,
  onSyncNow,
}) => {
  const { user, profile, signOut } = useAuth();
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthModalMode(mode);
    setAuthModalVisible(true);
  };

  const handleSignOut = () => {
    Alert.alert(
      'Çıkış Yap',
      'Hesabınızdan çıkış yapmak istediğinize emin misiniz? Yerel görevleriniz korunacaktır.',
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Çıkış Yap',
          style: 'destructive',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  };

  const displayName = profile?.full_name || user?.user_metadata?.full_name || 'Kullanıcı';
  const displayEmail = user?.email || 'Giriş yapılmadı';
  const initialLetter = displayName.charAt(0).toUpperCase() || 'U';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Üst Başlık */}
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>Hesap & Ayarlar</Text>
        <Text style={styles.headerTitle}>Profilim</Text>
      </View>

      {/* Kullanıcı Kartı */}
      <View style={styles.profileCard}>
        {user ? (
          <View style={styles.userInfoRow}>
            {/* Avatar */}
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initialLetter}</Text>
              <View style={styles.onlineBadge}>
                <Ionicons name="checkmark" size={10} color={Colors.textWhite} />
              </View>
            </View>

            {/* İsim & E-posta */}
            <View style={styles.userDetails}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.userName}>{displayName}</Text>
                <Ionicons name="sparkles" size={16} color={Colors.primary} style={{ marginLeft: 6 }} />
              </View>
              <Text style={styles.userEmail}>{displayEmail}</Text>
              <View style={styles.connectedBadge}>
                <View style={styles.greenDot} />
                <Text style={styles.connectedText}>Supabase Bulutuna Bağlı</Text>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.guestContainer}>
            <View style={styles.guestAvatar}>
              <Ionicons name="person-outline" size={32} color={Colors.primary} />
            </View>
            <Text style={styles.guestTitle}>Henüz Giriş Yapmadınız</Text>
            <Text style={styles.guestSubtitle}>
              Görevlerinizi bulutta yedeklemek ve tüm cihazlarınızda eşitlemek için giriş yapın.
            </Text>

            <View style={styles.guestButtonRow}>
              <TouchableOpacity
                style={styles.loginButton}
                onPress={() => handleOpenAuth('login')}
                activeOpacity={0.8}
              >
                <Text style={styles.loginButtonText}>Giriş Yap</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.registerButton}
                onPress={() => handleOpenAuth('register')}
                activeOpacity={0.8}
              >
                <Text style={styles.registerButtonText}>Kayıt Ol</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      {/* İstatistikler */}
      <Text style={styles.sectionTitle}>Aktivite & Başarılar</Text>
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <View style={[styles.statIconBg, { backgroundColor: '#FCE7F3' }]}>
            <Ionicons name="checkbox-outline" size={20} color={Colors.primary} />
          </View>
          <Text style={styles.statNumber}>{totalTasks}</Text>
          <Text style={styles.statLabel}>Toplam Görev</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIconBg, { backgroundColor: Colors.successLight }]}>
            <Ionicons name="checkmark-done" size={20} color={Colors.success} />
          </View>
          <Text style={styles.statNumber}>{completedTasks}</Text>
          <Text style={styles.statLabel}>Tamamlanan</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIconBg, { backgroundColor: '#FFEDD5' }]}>
            <Ionicons name="flame" size={20} color="#EA580C" />
          </View>
          <Text style={styles.statNumber}>{pomodoroSessions}</Text>
          <Text style={styles.statLabel}>Pomodoro Seansı</Text>
        </View>
      </View>

      {/* Bulut Senkronizasyon Durumu */}
      <View style={styles.cloudCard}>
        <View style={styles.cloudHeader}>
          <View style={styles.cloudIconContainer}>
            <Ionicons name="cloud-done-outline" size={24} color={Colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cloudTitle}>Bulut Senkronizasyonu</Text>
            <Text style={styles.cloudSubtitle}>
              {user
                ? 'Tüm görevleriniz Supabase veritabanı ile senkronize ediliyor.'
                : 'Görevleriniz cihazınızda yerel olarak güvenle saklanıyor.'}
            </Text>
          </View>
        </View>

        {user && onSyncNow && (
          <TouchableOpacity
            style={styles.syncButton}
            onPress={onSyncNow}
            activeOpacity={0.8}
          >
            <Ionicons name="sync-outline" size={16} color={Colors.primaryDark} style={{ marginRight: 6 }} />
            <Text style={styles.syncButtonText}>Şimdi Eşitle</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Çıkış Yap Butonu */}
      {user && (
        <TouchableOpacity
          style={styles.signOutButton}
          onPress={handleSignOut}
          activeOpacity={0.8}
        >
          <Ionicons name="log-out-outline" size={20} color={Colors.danger} style={{ marginRight: 8 }} />
          <Text style={styles.signOutButtonText}>Oturumu Kapat</Text>
        </TouchableOpacity>
      )}

      {/* Uygulama Sürüm Notu */}
      <View style={styles.footer}>
        <Text style={styles.versionText}>BT-LAB v1.0.0 • Supabase Destekli</Text>
        <Text style={styles.madeWithLoveText}>Gününüz güzel ve verimli geçsin 💖</Text>
      </View>

      {/* Auth Modal */}
      <AuthModal
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        initialMode={authModalMode}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    paddingBottom: 90,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  headerSubtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.semiBold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: Typography.sizes.title,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  profileCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.card,
  },
  userInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
    position: 'relative',
    marginRight: Spacing.md,
  },
  avatarText: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.primaryDark,
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.card,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  userEmail: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textMuted,
    marginTop: 2,
  },
  connectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
    marginRight: 5,
  },
  connectedText: {
    fontSize: Typography.sizes.xs - 1,
    color: Colors.success,
    fontWeight: Typography.weights.bold,
  },
  guestContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  guestAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  guestTitle: {
    fontSize: Typography.sizes.md + 1,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  guestSubtitle: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  guestButtonRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    width: '100%',
  },
  loginButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.sm + 4,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    ...Shadows.floating,
  },
  loginButtonText: {
    color: Colors.textWhite,
    fontWeight: Typography.weights.bold,
    fontSize: Typography.sizes.sm,
  },
  registerButton: {
    flex: 1,
    backgroundColor: Colors.cardSecondary,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: Spacing.sm + 4,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  registerButtonText: {
    color: Colors.textPrimary,
    fontWeight: Typography.weights.semiBold,
    fontSize: Typography.sizes.sm,
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.card,
  },
  statIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  statNumber: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.textMuted,
    marginTop: 2,
    textAlign: 'center',
  },
  cloudCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md + 2,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.card,
  },
  cloudHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cloudIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  cloudTitle: {
    fontSize: Typography.sizes.sm + 1,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  cloudSubtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    marginTop: 2,
    lineHeight: 16,
  },
  syncButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: BorderRadius.md,
    paddingVertical: 8,
    marginTop: Spacing.md,
  },
  syncButtonText: {
    fontSize: Typography.sizes.xs + 1,
    fontWeight: Typography.weights.bold,
    color: Colors.primaryDark,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FECDD3',
    marginHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  signOutButtonText: {
    color: Colors.danger,
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  versionText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weights.medium,
  },
  madeWithLoveText: {
    fontSize: Typography.sizes.xs,
    color: Colors.primary,
    marginTop: 4,
    fontWeight: Typography.weights.semiBold,
  },
});
