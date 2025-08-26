import { createRouter } from './src/router.js';
import { initializeAuth } from './src/auth.js';
import { initializeDatabase } from './src/database.js';

// Initialize the application
async function initApp() {
  try {
    // Initialize database with default users
    await initializeDatabase();
    
    // Initialize authentication
    initializeAuth();
    
    // Initialize router
    const router = createRouter();
    
    // Start the application
    router.start();
    
    console.log('🚀 FutureDev Training Platform initialized successfully!');
  } catch (error) {
    console.error('❌ Failed to initialize application:', error);
  }
}

// Start the app when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
