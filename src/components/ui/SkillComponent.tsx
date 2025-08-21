import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Skill } from '../../types';
import { COLORS, SIZES, SHADOWS } from '../../utils/constants';

interface SkillComponentProps {
  skill: Skill;
  onPress?: () => void;
}

const SkillComponent: React.FC<SkillComponentProps> = ({ skill, onPress }) => {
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

  const getBackgroundColor = (color: string): string => {
    const colorMap: { [key: string]: string } = {
      brown: COLORS.brown,
      pink: COLORS.pink,
      green: COLORS.green,
      purple: COLORS.purple,
      blue: COLORS.blue,
      orange: COLORS.orange,
    };
    return colorMap[color] || COLORS.primary;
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
          {
            backgroundColor: getBackgroundColor(skill.color),
            transform: [{ scale: scaleValue }],
          },
        ]}
      >
        {skill.icon && (
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>{skill.icon}</Text>
          </View>
        )}
        
        <View style={styles.content}>
          <Text style={styles.title}>{skill.title}</Text>
          <Text style={styles.description} numberOfLines={4}>
            {skill.content}
          </Text>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: SIZES.radius,
    padding: SIZES.padding * 1.5,
    marginBottom: SIZES.margin,
    minHeight: 120,
    ...SHADOWS.card,
  },
  iconContainer: {
    position: 'absolute',
    top: SIZES.padding,
    right: SIZES.padding,
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SIZES.base,
  },
  description: {
    fontSize: SIZES.caption,
    color: COLORS.white,
    lineHeight: 20,
    opacity: 0.9,
  },
});

export default SkillComponent;