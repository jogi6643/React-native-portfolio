import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { UserProfile } from '../../types';
import { COLORS, SIZES, SHADOWS } from '../../utils/constants';

interface ProfileCardProps {
  profile: UserProfile;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
  
  const handleDownloadCV = () => {
    Alert.alert(
      'Download CV',
      'CV download functionality will be implemented here.',
      [{ text: 'OK' }]
    );
  };

  const InfoRow = ({ icon, label, value }: { icon: string; label: string; value: string }) => (
    <View style={styles.infoRow}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Profile Image */}
      <View style={styles.avatarContainer}>
        <Image
          source={{ uri: profile.avatar }}
          style={styles.avatar}
        />
      </View>
      
      {/* Name & Title */}
      <Text style={styles.name}>{profile.name}</Text>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{profile.title}</Text>
      </View>
      
      {/* Contact Information */}
      <View style={styles.infoSection}>
        <InfoRow icon="📞" label="Phone" value={profile.phone} />
        <InfoRow icon="🎂" label="Birth Date" value={profile.birthDate} />
        <InfoRow icon="📍" label="Address" value={profile.address} />
        <InfoRow icon="✉️" label="Email" value={profile.email} />
      </View>
      
      {/* Download CV Button */}
      <TouchableOpacity
        style={styles.downloadButton}
        onPress={handleDownloadCV}
        activeOpacity={0.8}
      >
        <Text style={styles.downloadButtonText}>Download CV</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.padding * 1.5,
    margin: SIZES.margin,
    alignItems: 'center',
    ...SHADOWS.profile,
  },
  avatarContainer: {
    marginBottom: SIZES.margin,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  name: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: SIZES.base / 2,
  },
  titleContainer: {
    backgroundColor: COLORS.gray[100],
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base,
    borderRadius: SIZES.radius / 2,
    marginBottom: SIZES.margin,
  },
  title: {
    fontSize: SIZES.body,
    color: COLORS.gray[600],
    textAlign: 'center',
  },
  infoSection: {
    width: '100%',
    marginBottom: SIZES.margin,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[100],
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.gray[50],
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  icon: {
    fontSize: 18,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: SIZES.small,
    color: COLORS.gray[500],
    marginBottom: 2,
  },
  infoValue: {
    fontSize: SIZES.body,
    color: COLORS.black,
    fontWeight: '500',
  },
  downloadButton: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radius,
    paddingHorizontal: SIZES.padding * 2,
    paddingVertical: SIZES.padding,
    width: '100%',
  },
  downloadButtonText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default ProfileCard;