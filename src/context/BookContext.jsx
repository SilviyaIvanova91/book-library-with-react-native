import { createContext, useEffect, useState, useCallback } from "react";

import { getAll, getFeatured } from "../api/books.api";

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshBooks = useCallback(async () => {
    try {
      setIsRefreshing(true);

      const [allBooks, featured] = await Promise.all([getAll(), getFeatured()]);

      setBooks(allBooks);
      setFeaturedBooks(featured);

      return allBooks;
    } catch (error) {
      console.log(
        "Error loading books:",
        error.response?.data || error.message,
      );
      throw error;
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    refreshBooks().catch(() => {});
  }, [refreshBooks]);

  const filteredBooks = selectedCategory
    ? books.filter((b) =>
        b.category
          ?.split(",")
          .map((c) => c.trim())
          .includes(selectedCategory),
      )
    : books;

  const values = {
    books: filteredBooks,
    allBooks: books,
    setBooks,
    featuredBooks,
    selectedCategory,
    setSelectedCategory,
    isLoading,
    isRefreshing,
    refreshBooks,
  };

  return <BookContext.Provider value={values}>{children}</BookContext.Provider>;
};
