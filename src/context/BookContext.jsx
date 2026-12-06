import { createContext, useEffect, useState, useCallback } from "react";

import { getAll, getFeatured } from "../api/books.api";

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const refreshBooks = useCallback(async () => {
    try {
      setIsRefreshing(true);
      setError(null);

      const allBooks = await getAll();
      setBooks(allBooks);

      const featured = await getFeatured();
      setFeaturedBooks(featured);
    } catch (error) {
      console.log("ERROR STATUS:", error.response?.status);
      console.log("ERROR DATA:", error.response?.data);
      console.log("ERROR MESSAGE:", error.message);

      setError(error);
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
    error,
  };

  return <BookContext.Provider value={values}>{children}</BookContext.Provider>;
};
