const API_URL = "http://localhost:5000/api"; // Update to your Railway URL in production

// Helper: get token
const getToken = () => localStorage.getItem("token");

// ========================= Auth =========================
export const signupUser = async (username, email, password) => {
  const res = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const loginUser = async (emailOrUsername, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ emailOrUsername, password }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "login.html";
};

// ========================= Profile =========================
export const getProfile = async () => {
  const res = await fetch(`${API_URL}/auth/profile`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const updateProfile = async (username, email) => {
  const res = await fetch(`${API_URL}/auth/update-profile`, {
    method: "PUT",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}` 
    },
    body: JSON.stringify({ username, email }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

// ========================= Users =========================
export const getAllUsers = async () => {
  const res = await fetch(`${API_URL}/users`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const followUser = async (id) => {
  const res = await fetch(`${API_URL}/users/${id}/follow`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const unfollowUser = async (id) => {
  const res = await fetch(`${API_URL}/users/${id}/unfollow`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

// ========================= Posts =========================
export const createPost = async (content, imageFile) => {
  const formData = new FormData();
  formData.append("content", content);
  if (imageFile) formData.append("image", imageFile);

  const res = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const getFeed = async () => {
  const res = await fetch(`${API_URL}/posts`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const likePost = async (id) => {
  const res = await fetch(`${API_URL}/posts/${id}/like`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const unlikePost = async (id) => {
  const res = await fetch(`${API_URL}/posts/${id}/unlike`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const commentPost = async (id, text) => {
  const res = await fetch(`${API_URL}/posts/${id}/comment`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}` 
    },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

// ========================= Messages =========================
export const sendMessage = async (receiverId, text) => {
  const res = await fetch(`${API_URL}/messages`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}` 
    },
    body: JSON.stringify({ receiverId, text }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const getMessages = async (receiverId) => {
  const res = await fetch(`${API_URL}/messages/${receiverId}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

// ========================= Notifications =========================
export const getNotifications = async () => {
  const res = await fetch(`${API_URL}/notifications`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const markNotificationAsRead = async (id) => {
  const res = await fetch(`${API_URL}/notifications/${id}/read`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};
