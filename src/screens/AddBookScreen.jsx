import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState, useContext } from "react";

import InputField from "../components/InputField";
import CategoryDropdown from "../components/CategoryDropdown";
import { create } from "../api/books.api";
import { BookContext } from "../context/BookContext";
import useAuth from "../context/auth-context/useAuth";

export default function AddBookScreen({ navigation }) {
  const { user } = useAuth();

  const [isSaving, setIsSaving] = useState(false);
  const { refreshBooks } = useContext(BookContext);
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

  const handleSave = async () => {
    if (!book.title.trim() || !book.author.trim()) {
      Alert.alert(
        "Missing information",
        "Please enter the book title and author.",
      );
      return;
    }

    try {
      setIsSaving(true);

      const newBook = {
        title: book.title.trim(),
        author: book.author.trim(),
        year: book.year ? Number(book.year) : null,
        category: book.category.trim(),
        pageCount: book.pageCount ? Number(book.pageCount) : null,
        price: book.price ? Number(book.price) : null,
        coverUrl: book.coverUrl.trim() || null,
        description: book.description.trim(),
      };

      if (!user?.id) {
        Alert.alert("Authentication error", "Please log in again.");
        return;
      }

      await create(newBook, user.id);
      await refreshBooks();

      Alert.alert("Success!", "Your book has been added to the library.", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      console.error(
        "Error adding book:",
        error.response?.data || error.message,
      );

      Alert.alert(
        "Error",
        error.response?.data?.message ||
          "Something went wrong while adding the book.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
      >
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
            value={book.title}
            onChangeText={(value) => updateField("title", value)}
          />

          <InputField
            label="Author *"
            placeholder="Enter author's name"
            value={book.author}
            onChangeText={(value) => updateField("author", value)}
          />

          <View style={styles.row}>
            <View style={styles.half}>
              <InputField
                label="Publication Year"
                placeholder="2024"
                value={book.year}
                onChangeText={(value) => updateField("year", value)}
              />
            </View>

            <View style={styles.half}>
              <InputField
                label="Pages"
                placeholder="320"
                value={book.pageCount}
                onChangeText={(value) => updateField("pageCount", value)}
              />
            </View>
          </View>

          <CategoryDropdown
            value={book.category}
            onChange={(value) => updateField("category", value)}
          />

          <InputField
            label="Price (€)"
            placeholder="19.99"
            value={book.price}
            onChangeText={(value) => updateField("price", value)}
          />

          <Text style={styles.sectionTitle}>Book Cover</Text>

          <InputField
            label="Cover Image URL"
            placeholder="https://example.com/book-cover.jpg"
            value={book.coverUrl}
            onChangeText={(value) => updateField("coverUrl", value)}
          />

          <Text style={styles.sectionTitle}>About the Book</Text>

          <InputField
            label="Description"
            placeholder="Write a short description..."
            value={book.description}
            onChangeText={(value) => updateField("description", value)}
            multiline
          />

          <TouchableOpacity
            style={[styles.saveButton, isSaving && { opacity: 0.6 }]}
            onPress={handleSave}
            disabled={isSaving}
          >
            <Ionicons name="add-circle-outline" size={21} color="#fff" />

            <Text style={styles.saveButtonText}>
              {isSaving ? "Adding Book..." : "Add Book to Library"}
            </Text>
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
