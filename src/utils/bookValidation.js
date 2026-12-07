export const validateBook = (book, coverImage) => {
  const title = book.title?.trim() || "";
  const author = book.author?.trim() || "";
  const year = book.year?.trim() || "";
  const pageCount = book.pageCount?.trim() || "";
  const price = book.price?.trim() || "";
  const category = book.category?.trim() || "";

  if (!title) {
    return "Book title is required.";
  }

  if (title.length < 2 || title.length > 50) {
    return "Book title must contain between 2 and 50 characters.";
  }

  if (!author) {
    return "Author is required.";
  }

  if (author.length < 2) {
    return "Author name must contain at least 2 characters.";
  }

  if (
    year &&
    (Number(year) < 1000 || Number(year) > new Date().getFullYear())
  ) {
    return "Enter a valid publication year.";
  }

  if (!pageCount) {
    return "Page count is required.";
  }

  if (Number(pageCount) < 0) {
    return "Page count must be a positive whole number.";
  }

  if (!category) {
    return "Please select a category.";
  }

  if (!coverImage && !book.coverUrl) {
    return "Please select a book cover.";
  }

  return null;
};
