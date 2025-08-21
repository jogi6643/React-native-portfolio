import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Dimensions,
  TouchableOpacity,
  ListRenderItem,
   Image,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// import BlogPost from '../components/ui/BlogPost';
import { Blog } from "../types";
import { dummyBlogPosts } from "../data/dummyData";
import { COLORS, SIZES, SHADOWS } from "../utils/constants";
const { width } = Dimensions.get("window");

const BlogsScreen: React.FC = () => {
  const [blogData, setBlogData] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  useEffect(() => {
    loadBlogData();
  }, []);

  const loadBlogData = async () => {
    try {
      setLoading(true);

      // Simulate API call with delay
      setTimeout(() => {
        setBlogData(dummyBlogPosts);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error("Error loading about data:", error);
      setBlogData(dummyBlogPosts);
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBlogData();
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
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ padding: 16 }}
      >
        <Text style={styles.header}>Blogs</Text>
        <View style={styles.divider} />

        {dummyBlogPosts.map((blog) => (
          <TouchableOpacity key={blog.id} style={styles.card}>
            <Image source={{ uri: blog.image }} style={styles.image} />
            <View style={styles.textContainer}>
              <Text style={styles.title} numberOfLines={2}>
                {blog.title}
              </Text>
              <Text style={styles.meta}>{blog.date} • {blog.category}</Text>
              <Text style={styles.description} numberOfLines={2}>
                {blog.description}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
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
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background.primary,
  },
  loadingText: {
    marginTop: SIZES.margin,
    fontSize: SIZES.body,
    color: COLORS.gray[600],
  },
 
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2, // shadow on Android
  },
  image: {
    width: '100%',
    height: 150,
  },
  textContainer: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  meta: {
    fontSize: 12,
    color: '#666',
    marginVertical: 4,
  },
  description: {
    fontSize: 14,
    color: '#444',
  },
   divider: {
    height: 2,
    backgroundColor: COLORS.gray[400],
    marginBottom: SIZES.margin,
  },
});


export default BlogsScreen;
