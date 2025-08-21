import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SkillComponent from '../components/ui/SkillComponent';
import { AboutData, Skill } from '../types';
import { dummyAboutData } from '../data/dummyData';
import { COLORS, SIZES,SHADOWS } from '../utils/constants';

const AboutScreen: React.FC = () => {
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadAboutData();
  }, []);

  const loadAboutData = async () => {
    try {
      setLoading(true);
      
      // Simulate API call with delay
      setTimeout(() => {
        setAboutData(dummyAboutData);
        setLoading(false);
      }, 1000);
      
    } catch (error) {
      console.error('Error loading about data:', error);
      setAboutData(dummyAboutData);
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadAboutData();
    setRefreshing(false);
  };

  const handleSkillPress = (skill: Skill) => {
    Alert.alert(
      skill.title,
      skill.content,
      [{ text: 'OK' }],
      { cancelable: true }
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.content}>
          {/* About Section */}
          <View style={styles.aboutSection}>
            <Text style={styles.sectionTitle}>About</Text>
            <View style={styles.divider} />
            <Text style={styles.description}>
              {aboutData?.description || dummyAboutData.description}
            </Text>
          </View>

          {/* What I Do Section */}
          <View style={styles.skillsSection}>
            <Text style={styles.skillsTitle}>What I Do!</Text>
            
            <View style={styles.skillsGrid}>
              {(aboutData?.skills || dummyAboutData.skills).map((skill, index) => (
                <View key={skill.id} style={styles.skillItem}>
                  <SkillComponent
                    skill={skill}
                    onPress={() => handleSkillPress(skill)}
                  />
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background.primary,
  },
  loadingText: {
    marginTop: SIZES.margin,
    fontSize: SIZES.body,
    color: COLORS.gray[600],
  },
  content: {
    padding: SIZES.padding,
  },
  aboutSection: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.padding * 1.5,
    marginBottom: SIZES.margin * 1.5,
    ...SHADOWS.card,
  },
  sectionTitle: {
    fontSize: SIZES.h1,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: SIZES.base,
  },
  divider: {
    height: 2,
    backgroundColor: COLORS.gray[400],
    marginBottom: SIZES.margin,
  },
  description: {
    fontSize: SIZES.body,
    color: COLORS.gray[700],
    lineHeight: 24,
  },
  skillsSection: {
    marginBottom: SIZES.margin,
  },
  skillsTitle: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: SIZES.margin,
    paddingHorizontal: SIZES.base,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  skillItem: {
    width: '48%', // 2 columns with gap
  },
});

export default AboutScreen;
