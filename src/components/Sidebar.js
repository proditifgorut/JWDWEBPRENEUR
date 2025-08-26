import { getCurrentUser, logout } from '../auth.js';

export class Sidebar {
  constructor() {
    this.isOpen = window.innerWidth > 768;
    this.currentUser = getCurrentUser();
  }

  render() {
    const menuItems = [
      { path: '/dashboard', icon: '🏠', label: 'Dashboard' },
      { path: '/courses', icon: '📚', label: 'Courses' },
      { path: '/inventory', icon: '📦', label: 'Inventory' },
      { path: '/pos', icon: '💳', label: 'POS System' },
      ...(this.currentUser?.role === 'admin' ? [
        { path: '/users', icon: '👥', label: 'Users' }
      ] : [])
    ];

    return `
      <aside class="sidebar ${this.isOpen ? '' : 'closed'}" id="sidebar">
        <div class="p-6">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span class="text-xl">🚀</span>
            </div>
            <div>
              <h1 class="font-bold text-lg">FutureDev</h1>
              <p class="text-sm text-secondary">Training Platform</p>
            </div>
          </div>
          
          <nav class="space-y-2">
            ${menuItems.map(item => `
              <a href="${item.path}" 
                 class="sidebar-link flex items-center gap-3 p-3 rounded-lg text-secondary hover:bg-tertiary hover:text-primary transition-all duration-300 ${window.location.pathname === item.path ? 'bg-tertiary text-primary' : ''}"
                 data-path="${item.path}">
                <span class="text-lg">${item.icon}</span>
                <span class="font-medium">${item.label}</span>
              </a>
            `).join('')}
          </nav>
          
          <div class="mt-8 pt-8 border-t border-border">
            <div class="flex items-center gap-3 p-3 rounded-lg bg-tertiary">
              <img src="${this.currentUser?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}" 
                   alt="User Avatar" 
                   class="w-8 h-8 rounded-full">
              <div class="flex-1">
                <p class="font-medium text-sm">${this.currentUser?.name || 'User'}</p>
                <p class="text-xs text-secondary">${this.currentUser?.role || 'user'}</p>
              </div>
            </div>
            
            <button class="btn btn-ghost w-full mt-4" onclick="logout()">
              <span>🚪</span>
              Logout
            </button>
          </div>
        </div>
      </aside>
    `;
  }

  mount() {
    // Handle sidebar navigation
    document.querySelectorAll('.sidebar-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const path = e.currentTarget.dataset.path;
        window.navigate(path);
      });
    });

    // Make logout function globally available
    window.logout = logout;
  }

  toggle() {
    this.isOpen = !this.isOpen;
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (sidebar) {
      sidebar.classList.toggle('closed', !this.isOpen);
    }
    
    if (mainContent) {
      mainContent.classList.toggle('sidebar-closed', !this.isOpen);
    }
  }
}
