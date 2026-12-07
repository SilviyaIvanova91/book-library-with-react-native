import { api, supabaseUrl, uploadStorageObject } from "./api";

export async function uploadBookCover(image, userId) {
  if (!image?.uri) {
    throw new Error("Please choose a book cover image.");
  }

  if (!userId) {
    throw new Error("Please log in again before uploading a cover.");
  }

  const contentType = image.mimeType || "image/jpeg";
  const extension =
    contentType.split("/")[1]?.replace("jpeg", "jpg") || "jpg";
  const filePath = `${userId}/${Date.now()}.${extension}`;

  await uploadStorageObject("books", filePath, image.uri, contentType);

  return `${supabaseUrl}/storage/v1/object/public/books/${filePath}`;
}

export async function getAll() {
  const response = await api.get("/books");

  return response.data;
}

export async function getFeatured() {
  const response = await api.get("/books?select=*&order=title.asc&limit=5");

  return response.data;
}

export async function getById(id) {
  const response = await api.get(`/books?id=eq.${id}&select=*`);
  return response.data[0];
}

export async function create(book, userId) {
  const response = await api.post("/books", {
    ...book,
    user_id: userId,
  });

  return response.data;
}

export async function update(id, book, userId) {
  if (!userId) {
    throw new Error("Please log in before updating a book.");
  }

  try {
    console.log("BOOK ID:", id);
    console.log("DATA SENT:", book);

    const response = await api.patch(
      `/books?id=eq.${id}&user_id=eq.${userId}&select=*`,
      book,
      {
        headers: {
          Prefer: "return=representation",
        },
      },
    );

    console.log("UPDATE STATUS:", response.status);
    console.log("UPDATE RESPONSE:", response.data);

    if (!response.data || response.data.length === 0) {
      throw new Error(
        "Book was not updated. It may not exist, or you may not own it.",
      );
    }

    return response.data[0];
  } catch (error) {
    console.log("UPDATE ERROR:", error.response?.data || error.message);
    console.log("UPDATE STATUS:", error.response?.status);
    throw error;
  }
}

export async function deleteBook(id, userId) {
  if (!userId) {
    throw new Error("Please log in before deleting a book.");
  }

  const response = await api.delete(
    `/books?id=eq.${id}&user_id=eq.${userId}`,
    {
      headers: {
        Prefer: "return=representation",
      },
    },
  );

  if (!response.data?.length) {
    throw new Error(
      "Book was not deleted. It may not exist, or you may not own it.",
    );
  }

  return response.data;
}
