import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Alert } from "react-native";
import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} from "../api/wishlist.api";
import useAuth from "./auth-context/useAuth";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const { user, loading: authLoading } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const favoritesRef = useRef([]);
  const pendingActions = useRef(new Set());
  const userIdRef = useRef(user?.id);

  userIdRef.current = user?.id;

  useEffect(() => {
    let active = true;

    favoritesRef.current = [];
    setFavorites([]);
    setLoading(true);

    if (authLoading) {
      return () => {
        active = false;
      };
    }

    if (!user?.id) {
      setLoading(false);

      return () => {
        active = false;
      };
    }

    getWishlist(user.id)
      .then((wishlist) => {
        if (!active) return;

        const ids = wishlist.map((item) => item.book_id);
        favoritesRef.current = ids;
        setFavorites(ids);
      })
      .catch((error) => {
        console.error(
          "Failed to load wishlist:",
          error.response?.data || error.message,
        );

        if (active) {
          Alert.alert(
            "Wishlist unavailable",
            "Could not load your saved books. Please try again.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [authLoading, user?.id]);

  const isFavorite = (id) =>
    favorites.some((bookId) => String(bookId) === String(id));

  const toggleFavorite = async (book) => {
    if (loading) {
      Alert.alert("Please wait", "Your wishlist is still loading.");
      return;
    }

    const userId = user?.id;

    if (!userId) {
      Alert.alert("Log in required", "Log in to save books to your wishlist.");
      return;
    }

    const bookId = book?.id;

    if (bookId == null) {
      console.error("Cannot update wishlist: book ID is missing.");
      return;
    }

    const actionKey = `${userId}:${bookId}`;

    if (pendingActions.current.has(actionKey)) return;

    const exists = favoritesRef.current.some(
      (favoriteId) => String(favoriteId) === String(bookId),
    );
    const nextFavorites = exists
      ? favoritesRef.current.filter(
          (favoriteId) => String(favoriteId) !== String(bookId),
        )
      : [...favoritesRef.current, bookId];

    favoritesRef.current = nextFavorites;
    setFavorites(nextFavorites);
    pendingActions.current.add(actionKey);

    try {
      if (exists) {
        await removeFromWishlist(userId, bookId);
      } else {
        await addToWishlist(userId, bookId);
      }
    } catch (error) {
      console.error(
        "Failed to update wishlist:",
        error.response?.data || error.message,
      );

      if (userIdRef.current === userId) {
        const revertedFavorites = exists
          ? [...favoritesRef.current, bookId]
          : favoritesRef.current.filter(
              (favoriteId) => String(favoriteId) !== String(bookId),
            );

        favoritesRef.current = revertedFavorites;
        setFavorites(revertedFavorites);
      }

      Alert.alert(
        "Wishlist update failed",
        "Could not update your wishlist. Please try again.",
      );
    } finally {
      pendingActions.current.delete(actionKey);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite, loading }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider");
  }

  return context;
}
