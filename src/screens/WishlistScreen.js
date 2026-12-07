import { View, Text, ScrollView, StyleSheet, Pressable } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";

import { colors } from "../theme";
import BookCard from "../components/BookCard";
import { BookContext } from "../context/BookContext";
import { useFavorites } from "../context/FavoriteContext";

export default function WishlistScreen({ navigation }) {
  const { books } = useContext(BookContext);

  const { favorites, loading, toggleFavorite } = useFavorites();

  const favoriteBooks = books.filter((book) =>
    favorites.some((id) => String(id) === String(book.id)),
  );
  const renderRightActions = (book) => (
    <Pressable style={styles.deleteButton} onPress={() => toggleFavorite(book)}>
      <Ionicons name="trash-outline" size={24} color="#FFFFFF" />
      <Text style={styles.deleteText}>Delete</Text>
    </Pressable>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Loading your wishlist...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.subtitle}>Your favorite books in one place</Text>

        <Ionicons name="heart" size={28} color="#E85D75" />
      </View>

      <Text style={styles.count}>
        {favoriteBooks.length} {favoriteBooks.length === 1 ? "book" : "books"}
      </Text>

      {favoriteBooks.length > 0 ? (
        <View style={styles.bookList}>
          {favoriteBooks.map((book) => (
            <Swipeable
              key={book.id}
              renderRightActions={() => renderRightActions(book)}
              overshootRight={false}
              friction={2}
            >
              <BookCard
                {...book}
                navigation={navigation}
                onSelect={() => navigation.navigate("BookDetails", { book })}
              />
            </Swipeable>
          ))}
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-outline" size={65} color={colors.textMuted} />

          <Text style={styles.emptyTitle}>Your wishlist is empty</Text>

          <Text style={styles.emptyText}>
            Save your favorite books by pressing the heart icon in the catalog.
          </Text>

          <Pressable
            style={styles.button}
            onPress={() => navigation.navigate("Main")}
          >
            <Text style={styles.buttonText}>Explore Books</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 5,
  },
  count: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 15,
  },
  bookList: {
    gap: 15,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
  message: {
    color: colors.text,
    fontSize: 16,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 65,
    paddingHorizontal: 25,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.text,
    marginTop: 18,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 25,
  },

  button: {
    backgroundColor: "#3CA495",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    elevation: 3,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  deleteButton: {
    width: 70,
    backgroundColor: "#E85D5D",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    marginBottom: 16,
  },

  deleteText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 5,
  },
});
