import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Image,
  ActivityIndicator,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useState, useContext } from "react";
import * as ImagePicker from "expo-image-picker";

import InputField from "../components/InputField";
import CategoryDropdown from "../components/CategoryDropdown";
import { create, uploadBookCover } from "../api/books.api";
import { BookContext } from "../context/BookContext";
import useAuth from "../context/auth-context/useAuth";

export default function AddBookScreen({ navigation }) {
  const { user, isAuthenticated } = useAuth();

  const [isSaving, setIsSaving] = useState(false);
  const [coverImage, setCoverImage] = useState(null);

  const { refreshBooks } = useContext(BookContext);

  const [book, setBook] = useState({
    title: "",
    author: "",
    year: "",
    category: "",
    pageCount: "",
    price: "",
    description: "",
  });

  const updateField = (field, value) => {
    setBook((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const pickImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Please allow access to your photo library to select a book cover.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [3, 4],
        quality: 0.8,
      });

      if (!result.canceled) {
        const selectedImage = result.assets?.[0];

        if (!selectedImage) {
          throw new Error("The image picker returned no image.");
        }

        setCoverImage(selectedImage);
      }
    } catch (error) {
      console.log("Image picker error:", error);
      Alert.alert("Error", error.message || "Could not select the image.");
    }
  };

  const validateBook = () => {
    if (!book.title.trim()) {
      Alert.alert("Validation Error", "Book title is required.");
      return false;
    }

    if (book.title.trim().length < 2 || book.title.trim().length > 50) {
      Alert.alert(
        "Validation Error",
        "Book title must contain between 2 and 50 characters.",
      );
      return false;
    }

    if (!book.author.trim()) {
      Alert.alert("Validation Error", "Author is required.");
      return false;
    }

    if (book.author.trim().length < 2) {
      Alert.alert(
        "Validation Error",
        "Author name must contain at least 2 characters.",
      );
      return false;
    }

    if (
      book.year &&
      (Number(book.year) < 1000 || Number(book.year) > new Date().getFullYear())
    ) {
      Alert.alert("Validation Error", "Enter a valid publication year.");
      return false;
    }

    if (!book.pageCount.trim()) {
      Alert.alert("Validation Error", "Page Count is required.");
      return false;
    }

    if (book.pageCount && Number(book.pageCount) <= 0) {
      Alert.alert(
        "Validation Error",
        "Page count must be a positive whole number.",
      );
      return false;
    }

    if (book.price && Number(book.price) < 0) {
      Alert.alert(
        "Validation Error",
        "Enter a valid positive price with up to 2 decimal places.",
      );
      return false;
    }

    if (!book.category.trim()) {
      Alert.alert("Validation Error", "Please select a category.");
      return false;
    }

    if (!coverImage) {
      Alert.alert("Validation Error", "Please select a book cover.");
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateBook()) return;
    if (!isAuthenticated || !user?.id) {
      Alert.alert("Login required", "Please log in to add a book.", [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Log in",
          onPress: () => navigation.navigate("Auth"),
        },
      ]);
      return;
    }

    if (!book.title.trim() || !book.author.trim()) {
      Alert.alert(
        "Missing information",
        "Please enter the book title and author.",
      );
      return;
    }

    if (!coverImage) {
      Alert.alert(
        "Missing book cover",
        "Please select a picture for the book.",
      );
      return;
    }

    if (!user?.id) {
      Alert.alert("Authentication error", "Please log in again.");
      return;
    }

    try {
      setIsSaving(true);
      const coverUrl = await uploadBookCover(coverImage, user.id);

      const newBook = {
        title: book.title.trim(),
        author: book.author.trim(),
        year: book.year ? Number(book.year) : null,
        category: book.category.trim(),
        pageCount: book.pageCount ? Number(book.pageCount) : null,
        price: book.price ? Number(book.price) : null,
        coverUrl: coverUrl,
        description: book.description.trim(),
      };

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
          error.response?.data?.error ||
          error.message ||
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
        <View style={styles.intro}>
          <Text style={styles.introTitle}>A new story awaits!</Text>

          <Text style={styles.introText}>
            Fill in the details below to add a new book to your library.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Book Cover *</Text>

          <TouchableOpacity
            style={styles.imagePicker}
            onPress={pickImage}
            activeOpacity={0.8}
          >
            {coverImage ? (
              <Image
                source={{ uri: coverImage.uri }}
                style={styles.coverPreview}
                resizeMode="contain"
              />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={42}
                  color="#3CA495"
                />

                <Text style={styles.imageTitle}>Choose Book Cover</Text>

                <Text style={styles.imageSubtitle}>
                  Select a picture from your phone
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {coverImage && (
            <TouchableOpacity
              style={styles.changeImageButton}
              onPress={pickImage}
            >
              <Ionicons name="image-outline" size={18} color="#3CA495" />

              <Text style={styles.changeImageText}>Change Cover Image</Text>
            </TouchableOpacity>
          )}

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
            {isSaving ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Ionicons name="add-circle-outline" size={21} color="#fff" />
            )}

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

  imagePicker: {
    height: 210,
    backgroundColor: "#FBF9F6",
    borderWidth: 1.5,
    borderColor: "#CDE5DF",
    borderStyle: "dashed",
    borderRadius: 16,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  imagePlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },

  coverPreview: {
    width: "100%",
    height: "100%",
  },

  imageTitle: {
    color: "#263B39",
    fontWeight: "bold",
    fontSize: 15,
    marginTop: 12,
  },

  imageSubtitle: {
    color: "#999",
    fontSize: 12,
    marginTop: 5,
  },

  changeImageButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    padding: 12,
  },

  changeImageText: {
    color: "#3CA495",
    fontWeight: "600",
    fontSize: 13,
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
