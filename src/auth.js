import { getUsers } from './database.js';

let currentUser = null;

export function initializeAuth() {
  // Check for stored session
  const storedUser = localStorage.getItem('currentUser');
  if (storedUser) {
    currentUser = JSON.parse(storedUser);
  }
}

export function login(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    currentUser = { ...user };
    delete currentUser.password; // Don't store password in session
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    return { success: true, user: currentUser };
  }
  
  return { success: false, error: 'Invalid email or password' };
}

export function logout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  window.navigate('/login');
}

export function getCurrentUser() {
  return currentUser;
}

export function isAuthenticated() {
  return currentUser !== null;
}

export function hasRole(role) {
  return currentUser && currentUser.role === role;
}
