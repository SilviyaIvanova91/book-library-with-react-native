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
import { update, uploadBookCover } from "../api/books.api";
import { BookContext } from "../context/BookContext";
import useAuth from "../context/auth-context/useAuth";
import { colors } from "../theme";
import { validateBook } from "../utils/bookValidation";

export default function EditBookScreen({ navigation, route }) {
  const { book: selectedBook } = route.params;
  const { refreshBooks } = useContext(BookContext);
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [coverImage, setCoverImage] = useState(null);
  const isOwner =
    !!user?.id && String(selectedBook.user_id) === String(user.id);

  const [book, setBook] = useState({
    title: selectedBook.title || "",
    author: selectedBook.author || "",
    year: selectedBook.year?.toString() || "",
    category: selectedBook.category || "",
    pageCount: selectedBook.pageCount?.toString() || "",
    price: selectedBook.price?.toString() || "",
    coverUrl: selectedBook.coverUrl || "",
    description: selectedBook.description || "",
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
      console.error("Image picker error:", error);
      Alert.alert("Error", error.message || "Could not select the image.");
    }
  };

  const handleUpdate = async () => {
    if (!isOwner) {
      Alert.alert("Not allowed", "You can edit only books you added.");
      return;
    }

    const validationError = validateBook(book, coverImage);

    if (validationError) {
      Alert.alert("Validation Error", validationError);
      return;
    }

    try {
      setIsSaving(true);

      const coverUrl = coverImage
        ? await uploadBookCover(coverImage, user?.id)
        : book.coverUrl.trim() || null;

      const updatedBook = {
        title: book.title.trim(),
        author: book.author.trim(),
        year: book.year ? Number(book.year) : null,
        category: book.category.trim(),
        pageCount: book.pageCount ? Number(book.pageCount) : null,
        price: book.price ? Number(book.price) : null,
        coverUrl,
        description: book.description.trim(),
      };

      await update(selectedBook.id, updatedBook, user.id);
      await refreshBooks();

      Alert.alert("Success!", "Your book has been updated successfully.", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      console.error(
        "Error updating book:",
        error.response?.data || error.message,
      );

      Alert.alert(
        "Update failed",
        "Could not update this book. Confirm that you own it and try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOwner) {
    return (
      <View style={[styles.screen, styles.accessDenied]}>
        <Text style={styles.accessDeniedText}>
          You can edit only books you added.
        </Text>
        <TouchableOpacity
          style={styles.backToCatalogButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backToCatalogText}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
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
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </TouchableOpacity>

          <View>
            <Text style={styles.headerTitle}>Edit Book</Text>
            <Text style={styles.headerSubtitle}>
              Update your literary collection
            </Text>
          </View>
        </View>

        <View style={styles.intro}>
          <View style={styles.iconContainer}>
            <Ionicons name="create-outline" size={32} color="#3CA495" />
          </View>

          <Text style={styles.introTitle}>Update your story!</Text>

          <Text style={styles.introText}>
            Make changes to the book information below.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Book Cover</Text>

          <TouchableOpacity
            style={styles.coverPicker}
            onPress={pickImage}
            activeOpacity={0.85}
          >
            {coverImage || book.coverUrl ? (
              <Image
                source={{ uri: coverImage?.uri || book.coverUrl }}
                style={styles.coverPreview}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.coverPlaceholder}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={38}
                  color={colors.accent}
                />
                <Text style={styles.coverPlaceholderText}>
                  Choose a cover from your phone
                </Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.changeCoverButton}
            onPress={pickImage}
            activeOpacity={0.8}
          >
            <Ionicons name="image-outline" size={18} color={colors.accent} />
            <Text style={styles.changeCoverText}>
              {coverImage || book.coverUrl ? "Change cover" : "Choose cover"}
            </Text>
          </TouchableOpacity>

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
            onPress={handleUpdate}
            disabled={isSaving}
          >
            {isSaving ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Ionicons name="save-outline" size={21} color="#fff" />
            )}

            <Text style={styles.saveButtonText}>
              {isSaving ? "Updating Book..." : "Save Changes"}
            </Text>
          </TouchableOpacity>

          <Text style={styles.footerText}>* Required fields</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  accessDenied: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  accessDeniedText: {
    color: colors.text,
    fontSize: 16,
    textAlign: "center",
  },
  backToCatalogButton: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: colors.accent,
  },
  backToCatalogText: {
    color: "#FFFFFF",
    fontWeight: "700",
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
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: "bold",
    color: colors.text,
  },
  headerSubtitle: {
    color: colors.textMuted,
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
    backgroundColor: "#F0E8DE",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 13,
  },
  introTitle: {
    fontSize: 21,
    fontWeight: "bold",
    color: colors.text,
  },
  introText: {
    textAlign: "center",
    color: colors.textMuted,
    marginTop: 7,
    lineHeight: 20,
  },
  form: {
    backgroundColor: colors.card,
    marginHorizontal: 18,
    marginBottom: 30,
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: colors.text,
    marginTop: 12,
    marginBottom: 17,
  },
  coverPicker: {
    width: 150,
    height: 225,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#FCFAF7",
  },
  coverPreview: {
    width: "100%",
    height: "100%",
  },
  coverPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
    padding: 14,
  },
  coverPlaceholderText: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 10,
  },
  changeCoverButton: {
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingVertical: 12,
  },
  changeCoverText: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: "700",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  half: {
    flex: 1,
  },
  saveButton: {
    backgroundColor: "#B87550",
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
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 12,
    textAlign: "center",
  },
});
