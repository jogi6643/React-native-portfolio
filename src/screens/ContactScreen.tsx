import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS, SIZES, SHADOWS } from "../utils/constants";

const ContactScreen: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert("Error", "All fields are required!");
      return;
    }
    Alert.alert("Success", "Message sent successfully!");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Contact Section */}
          <View style={styles.contactSection}>
            <Text style={styles.sectionTitle}>Contact</Text>
            <View style={styles.divider} />

            <Text style={styles.description}>
              I'm Always Open To Discussing Product{"\n"}
              <Text style={{ fontWeight: "bold" }}>
                design work or partnerships.
              </Text>
            </Text>

            {/* Name */}
            <Text style={styles.label}>Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              value={name}
              onChangeText={setName}
            />

            {/* Email */}
            <Text style={styles.label}>Email *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />

            {/* Message */}
            <Text style={styles.label}>Message *</Text>
            <TextInput
              style={[styles.input, { height: 120, textAlignVertical: "top" }]}
              placeholder="Enter your message"
              value={message}
              onChangeText={setMessage}
              multiline
            />

            {/* Submit Button */}
            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>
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
  content: {
    padding: SIZES.padding,
  },
  contactSection: {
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
    lineHeight: 22,
    marginBottom: SIZES.margin,
  },
  label: {
    fontSize: SIZES.body,
    color: COLORS.black,
    marginBottom: 4,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.gray[400],
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    fontSize: SIZES.body,
    backgroundColor: COLORS.background.secondary,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    fontWeight: "bold",
  },
});

export default ContactScreen;
