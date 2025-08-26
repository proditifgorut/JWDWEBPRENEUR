let currentUser = null;

const defaultUsers = [
  {
    id: 1,
    email: 'admin@admin.com',
    password: 'admin',
    name: 'Admin User',
    role: 'admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
  },
  {
    id: 2,
    email: 'user@user.com',
    password: 'user',
    name: 'Regular User',
    role: 'user',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user'
  }
];

export function initializeAuth() {
  // Check for stored session
  const storedUser = localStorage.getItem('currentUser');
  if (storedUser) {
    currentUser = JSON.parse(storedUser);
  }
}

export function login(email, password) {
  const user = defaultUsers.find(u => u.email === email && u.password === password);
  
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
