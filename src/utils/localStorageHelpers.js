// ============================================
// GLOWBASKET — LOCAL STORAGE HELPERS
// ============================================
// All data is stored in localStorage under two keys:
//   "glowbasket_users"       → array of all registered users
//   "glowbasket_currentUser" → the currently logged-in user (minimal, no password)

const USERS_KEY = 'glowbasket_users';
const CURRENT_USER_KEY = 'glowbasket_currentUser';

// --- Users Array ---

/** Get all registered users from localStorage */
export function getUsers() {
  try {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

/** Save the full users array back to localStorage */
export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// --- Current User ---

/** Get the currently logged-in user (no password field) */
export function getCurrentUser() {
  try {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

/** Set the current user session (store only safe fields) */
export function setCurrentUser(user) {
  // Never store password in currentUser session
  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
}

/** Clear the current user session (logout) */
export function clearCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

// --- User Data Updaters ---

/**
 * Get the full user record (including cart/wishlist/orders) for a given user id
 */
export function getFullUser(userId) {
  const users = getUsers();
  return users.find(u => u.id === userId) || null;
}

/**
 * Update a specific user's cart in localStorage
 * @param {string} userId
 * @param {Array} cart  — array of { productId, quantity, price, title, image }
 */
export function updateUserCart(userId, cart) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx !== -1) {
    users[idx].cart = cart;
    saveUsers(users);
  }
}

/**
 * Update a specific user's wishlist in localStorage
 * @param {string} userId
 * @param {Array} wishlist — array of product ids
 */
export function updateUserWishlist(userId, wishlist) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx !== -1) {
    users[idx].wishlist = wishlist;
    saveUsers(users);
  }
}

/**
 * Append a new order to a user's orders array
 * @param {string} userId
 * @param {Object} order
 */
export function addUserOrder(userId, order) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx !== -1) {
    if (!users[idx].orders) users[idx].orders = [];
    users[idx].orders.unshift(order); // newest first
    saveUsers(users);
  }
}

/** Get all orders for a user */
export function getUserOrders(userId) {
  const user = getFullUser(userId);
  return user ? (user.orders || []) : [];
}

/** Get cart items for a user */
export function getUserCart(userId) {
  const user = getFullUser(userId);
  return user ? (user.cart || []) : [];
}

/** Get wishlist for a user */
export function getUserWishlist(userId) {
  const user = getFullUser(userId);
  return user ? (user.wishlist || []) : [];
}

/** Update user profile info (name only for now) */
export function updateUserProfile(userId, updates) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx !== -1) {
    users[idx] = { ...users[idx], ...updates };
    saveUsers(users);
  }
}
