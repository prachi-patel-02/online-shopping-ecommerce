// ============================================
// GLOWBASKET — AUTH HELPERS
// ============================================
// Handles validation, password encoding, user registration, and login.
// NOTE: This uses base64 encoding for passwords — suitable for portfolio
// projects but NOT secure for production. In production, always use
// a real backend with bcrypt and HTTPS.

import { getUsers, saveUsers, setCurrentUser } from './localStorageHelpers';

// --- Validation ---

/** Validate that a name is non-empty and at least 2 characters */
export function validateName(name) {
  if (!name || name.trim().length < 2) {
    return 'Name must be at least 2 characters.';
  }
  return null;
}

/** Validate email format */
export function validateEmail(email) {
  if (!email || !email.trim()) {
    return 'Email is required.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return 'Please enter a valid email address.';
  }
  return null;
}

/** Validate password strength */
export function validatePassword(password) {
  if (!password) return 'Password is required.';
  if (password.length < 6) return 'Password must be at least 6 characters.';
  return null;
}

/** Validate that confirm password matches */
export function validateConfirmPassword(password, confirmPassword) {
  if (password !== confirmPassword) return 'Passwords do not match.';
  return null;
}

// --- Password Encoding ---
// Base64 encoding to obscure passwords in localStorage (NOT true security)

function encodePassword(password) {
  return btoa(unescape(encodeURIComponent(password)));
}

function decodeAndCompare(stored, input) {
  try {
    const decoded = decodeURIComponent(escape(atob(stored)));
    return decoded === input;
  } catch {
    return false;
  }
}

// --- User Registration ---

/**
 * Register a new user.
 * @returns {{ success: boolean, message: string, user?: object }}
 */
export function registerUser({ name, email, password }) {
  const users = getUsers();

  // Check for duplicate email (case-insensitive)
  const exists = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
  if (exists) {
    return { success: false, message: 'An account with this email already exists.' };
  }

  const newUser = {
    id: generateId(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password: encodePassword(password),
    cart: [],
    wishlist: [],
    orders: [],
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);
  setCurrentUser(newUser);

  return { success: true, message: 'Account created successfully!', user: newUser };
}

// --- Login ---

/**
 * Login an existing user.
 * @returns {{ success: boolean, message: string, user?: object }}
 */
export function loginUser({ email, password }) {
  const users = getUsers();

  const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user) {
    return { success: false, message: 'No account found with this email.' };
  }

  const passwordMatch = decodeAndCompare(user.password, password);
  if (!passwordMatch) {
    return { success: false, message: 'Incorrect password. Please try again.' };
  }

  setCurrentUser(user);
  return { success: true, message: 'Welcome back!', user };
}

// --- Forgot Password ---

/**
 * Check if a user exists by email (for forgot password flow)
 */
export function findUserByEmail(email) {
  const users = getUsers();
  return users.find(u => u.email.toLowerCase() === email.trim().toLowerCase()) || null;
}

/**
 * Reset a user's password
 */
export function resetPassword(email, newPassword) {
  const users = getUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === email.trim().toLowerCase());
  if (idx === -1) return { success: false, message: 'User not found.' };

  users[idx].password = encodePassword(newPassword);
  saveUsers(users);
  return { success: true, message: 'Password reset successfully!' };
}

// --- Utility ---

/** Generate a simple unique ID */
function generateId() {
  return 'user_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
}
