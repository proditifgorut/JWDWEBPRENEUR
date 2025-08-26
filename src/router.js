import { LandingPage } from './pages/LandingPage.js';
import { LoginPage } from './pages/LoginPage.js';
import { DashboardPage } from './pages/DashboardPage.js';
import { InventoryPage } from './pages/InventoryPage.js';
import { POSPage } from './pages/POSPage.js';
import { UsersPage } from './pages/UsersPage.js';
import { CoursesPage } from './pages/CoursesPage.js';
import { getCurrentUser } from './auth.js';

export function createRouter() {
  const routes = {
    '/': LandingPage,
    '/login': LoginPage,
    '/dashboard': DashboardPage,
    '/inventory': InventoryPage,
    '/pos': POSPage,
    '/users': UsersPage,
    '/courses': CoursesPage
  };

  const protectedRoutes = ['/dashboard', '/inventory', '/pos', '/users', '/courses'];

  function getCurrentPath() {
    return window.location.pathname || '/';
  }

  function navigate(path) {
    window.history.pushState({}, '', path);
    render();
  }

  function render() {
    const path = getCurrentPath();
    const currentUser = getCurrentUser();
    
    // Redirect to login if accessing protected route without authentication
    if (protectedRoutes.includes(path) && !currentUser) {
      window.history.replaceState({}, '', '/login');
      renderPage(LoginPage);
      return;
    }
    
    // Redirect to dashboard if accessing login while authenticated
    if (path === '/login' && currentUser) {
      window.history.replaceState({}, '', '/dashboard');
      renderPage(DashboardPage);
      return;
    }

    const PageComponent = routes[path] || LandingPage; // Default to LandingPage
    renderPage(PageComponent);
  }

  function renderPage(PageComponent) {
    const app = document.getElementById('app');
    if (app) {
      const page = new PageComponent();
      app.innerHTML = page.render();
      page.mount();
    }
  }

  function start() {
    // Handle browser back/forward buttons
    window.addEventListener('popstate', render);
    
    // Initial render
    render();
    
    // Set up global navigation
    window.navigate = navigate;
  }

  return { start, navigate, render };
}
