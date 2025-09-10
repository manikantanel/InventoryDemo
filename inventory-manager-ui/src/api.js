// src/api.js
// Use CRA proxy in development (see package.json "proxy") so we can
// call the backend with a relative path. In production, serve UI from
// the same origin as the backend or set an env var.
const API_BASE = "/orders";

function authHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const fetchStock = async () => {
  const res = await fetch(`${API_BASE}/stock`, { headers: { ...authHeaders() } });
  if (!res.ok) throw new Error("Failed to fetch stock");
  return res.json();
};

export const addStock = async (productId, qty) => {
  const res = await fetch(`${API_BASE}/addStock?productId=${productId}&qty=${qty}`, { headers: { ...authHeaders() } });
  return res.text();
};

export const reserveStock = async (productId, qty) => {
  const res = await fetch(`${API_BASE}/reserveStock?productId=${productId}&qty=${qty}`, { headers: { ...authHeaders() } });
  return res.text();
};
