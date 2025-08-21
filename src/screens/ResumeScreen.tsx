import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS, SIZES, SHADOWS } from "../utils/constants";
import { ResumeData } from "../types";
import { dummyResumeData } from "../data/dummyData";
import ExperienceCard from "../components/ui/ExperienceCard";
const ResumeScreen: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  useEffect(() => {
      loadResumeData();
    }, []);
  
    const loadResumeData = async () => {
      try {
        setLoading(true);
        
        // Simulate API call with delay
        setTimeout(() => {
          setResumeData(dummyResumeData);
          setLoading(false);
        }, 1000);
        
      } catch (error) {
        console.error('Error loading about data:', error);
         setResumeData(dummyResumeData);
        setLoading(false);
      }
    };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadResumeData();
    setRefreshing(false);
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
          {/* Reume Section */}
          <View style={styles.resumeSection}>
            <Text style={styles.sectionTitle}>Resume</Text>
            <View style={styles.divider} />
            <Text style={styles.description}>
              {resumeData?.summary || dummyResumeData.summary}
            </Text>
            {/* * experience */}
            <Text style={styles.sectionTitle}>Work Experience</Text>
            <View style={styles.divider} />
            <Text style={styles.description}>
              {(resumeData?.experience || dummyResumeData.experience).map(
                (exp) => (
                  <ExperienceCard key={exp.id} experience={exp} />
                )
              )}
            </Text>

            {/* * skills */}
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.divider} />
            <View style={styles.skillsGrid}>
              {(resumeData?.skills || dummyResumeData.skills).map(
                (skill, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.skillChip}
                    onPress={() => Alert.alert("Skill", skill)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.skillChipText}>{skill}</Text>
                  </TouchableOpacity>
                )
              )}
            </View>

            {/* * education */}
            <Text style={styles.sectionTitle}>Education</Text>
            <View style={styles.divider} />
            <View>
              {(resumeData?.education || dummyResumeData.education).map(
                (edu) => (
                  <TouchableOpacity key={edu.id} style={styles.educationCard}>
                    <View style={styles.educationHeader}>
                      <View style={styles.educationIcon}>
                        <Text style={styles.iconText}>🎓</Text>
                      </View>
                      <View style={styles.educationInfo}>
                        <Text style={styles.degree}>{edu.degree}</Text>
                        <Text style={styles.institution}>
                          {edu.institution}
                        </Text>
                        <Text style={styles.year}>{edu.year}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                )
              )}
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
  resumeSection: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.padding * 1.5,
    marginBottom: SIZES.margin * 1.5,
    ...SHADOWS.card,
  },
  sectionTitle: {
    fontSize: SIZES.h1,
    fontWeight: "bold",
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
  educationCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderLeftWidth: 4,
    borderLeftColor: "#6366F1",
  },
  educationHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  educationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  iconText: {
    fontSize: 20,
  },
  educationInfo: {
    flex: 1,
  },
  degree: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 4,
  },
  institution: {
    fontSize: 14,
    color: "#6366F1",
    fontWeight: "600",
    marginBottom: 2,
  },
  year: {
    fontSize: 12,
    color: "#6B7280",
  },
   skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  skillChip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#6366F1',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    margin: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  skillChipText: {
    color: '#6366F1',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ResumeScreen;
