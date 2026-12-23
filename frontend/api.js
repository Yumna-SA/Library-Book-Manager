
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export const getItems = () => request("/api/books");

export const createItem = (book) =>
  request("/api/books", {
    method: "POST",
    body: JSON.stringify(book),
  });

export const updateItem = (id, book) =>
  request(`/api/books/${id}`, {
    method: "PATCH",
    body: JSON.stringify(book),
  });

export const deleteItem = (id) =>
  request(`/api/books/${id}`, {
    method: "DELETE",
  });
