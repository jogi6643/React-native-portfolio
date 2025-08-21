import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { WorkExperience } from '../../types';
import { COLORS, SIZES, SHADOWS } from '../../utils/constants';

interface ExperienceCardProps {
  experience: WorkExperience;
  onPress?: () => void;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, onPress }) => {
  const scaleValue = new Animated.Value(1);

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
    >
      <Animated.View
        style={[
          styles.container,
          { transform: [{ scale: scaleValue }] },
        ]}
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.position}>{experience.position}</Text>
            <Text style={styles.company}>{experience.company}</Text>
          </View>
          <View style={styles.durationBadge}>
            <Text style={styles.duration}>{experience.duration}</Text>
          </View>
        </View>
        
        <Text style={styles.description} numberOfLines={3}>
          {experience.description}
        </Text>
        
        {/* Experience Icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>💼</Text>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    ...SHADOWS.card,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  headerLeft: {
    flex: 1,
    marginRight: 12,
  },
  position: {
    fontSize: 18,
    fontWeight: 'bold',
    // color: COLORS.textPrimary,
    marginBottom: 4,
  },
  company: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: '600',
  },
  durationBadge: {
    // backgroundColor: COLORS.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  duration: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    // color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  iconContainer: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 16,
  },
});

export default ExperienceCard;