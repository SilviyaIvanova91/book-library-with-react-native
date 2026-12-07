import { api } from "./api";

export async function getWishlist(userId) {
  const response = await api.get(
    `/wishlist?user_id=eq.${userId}&select=*,books(*)`,
  );

  return response.data;
}

export async function addToWishlist(userId, bookId) {
  const response = await api.post("/wishlist", {
    user_id: userId,
    book_id: bookId,
  });

  return response.data;
}

export async function removeFromWishlist(userId, bookId) {
  await api.delete(`/wishlist?user_id=eq.${userId}&book_id=eq.${bookId}`);
}
