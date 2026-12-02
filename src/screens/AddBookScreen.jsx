import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

import { homeColors as colors } from "../theme";

export default function AddBookScreen({ navigation }) {
  const [book, setBook] = useState({
    title: "",
    author: "",
    year: "",
    category: "",
    pageCount: "",
    price: "",
    coverUrl: "",
    description: "",
  });

  const updateField = (field, value) => {
    setBook((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Connect your Supabase insert function here
    console.log("New book:", book);
  };

  const InputField = ({
    label,
    placeholder,
    field,
    multiline = false,
    keyboardType = "default",
  }) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.textArea]}
        placeholder={placeholder}
        placeholderTextColor="#A6A6A6"
        value={book[field]}
        onChangeText={(value) => updateField(field, value)}
        multiline={multiline}
        keyboardType={keyboardType}
      />
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={22} color="#333" />
          </TouchableOpacity>

          <View>
            <Text style={styles.headerTitle}>Add a Book</Text>
            <Text style={styles.headerSubtitle}>
              Expand your literary collection
            </Text>
          </View>
        </View>

        <View style={styles.intro}>
          <View style={styles.iconContainer}>
            <Ionicons name="book-outline" size={32} color="#3CA495" />
          </View>
          <Text style={styles.introTitle}>A new story awaits!</Text>
          <Text style={styles.introText}>
            Fill in the details below to add a new book to your library.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Book Information</Text>

          <InputField
            label="Book Title *"
            placeholder="Enter book title"
            field="title"
          />

          <InputField
            label="Author *"
            placeholder="Enter author's name"
            field="author"
          />

          <View style={styles.row}>
            <View style={styles.half}>
              <InputField
                label="Publication Year"
                placeholder="2024"
                field="year"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.half}>
              <InputField
                label="Pages"
                placeholder="320"
                field="pageCount"
                keyboardType="numeric"
              />
            </View>
          </View>

          <InputField
            label="Category"
            placeholder="Fantasy, Adventure, Romance..."
            field="category"
          />

          <InputField
            label="Price (€)"
            placeholder="19.99"
            field="price"
            keyboardType="decimal-pad"
          />

          <Text style={styles.sectionTitle}>Book Cover</Text>

          <InputField
            label="Cover Image URL"
            placeholder="https://example.com/book-cover.jpg"
            field="coverUrl"
          />

          <Text style={styles.sectionTitle}>About the Book</Text>

          <InputField
            label="Description"
            placeholder="Write a short description about the book..."
            field="description"
            multiline
          />

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Ionicons name="add-circle-outline" size={21} color="#fff" />
            <Text style={styles.saveButtonText}>Add Book to Library</Text>
          </TouchableOpacity>

          <Text style={styles.footerText}>* Required fields</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FBF7F1",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingTop: 55,
    gap: 15,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#263B39",
  },
  headerSubtitle: {
    color: "#888",
    fontSize: 13,
    marginTop: 3,
  },
  intro: {
    alignItems: "center",
    padding: 25,
    marginTop: 15,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: "#E5F5F1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 13,
  },
  introTitle: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#263B39",
  },
  introText: {
    textAlign: "center",
    color: "#888",
    marginTop: 7,
    lineHeight: 20,
  },
  form: {
    backgroundColor: "#fff",
    marginHorizontal: 18,
    marginBottom: 30,
    padding: 20,
    borderRadius: 22,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#263B39",
    marginTop: 12,
    marginBottom: 17,
  },
  field: {
    marginBottom: 17,
    flex: 1,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#444",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#FBF9F6",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    color: "#333",
  },
  textArea: {
    height: 110,
    textAlignVertical: "top",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  half: {
    flex: 1,
  },
  saveButton: {
    backgroundColor: "#3CA495",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 15,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
  },
  footerText: {
    color: "#999",
    fontSize: 12,
    marginTop: 12,
    textAlign: "center",
  },
});
