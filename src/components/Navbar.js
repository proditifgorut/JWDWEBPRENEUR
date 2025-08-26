export class Navbar {
  constructor(sidebar) {
    this.sidebar = sidebar;
  }

  render() {
    return `
      <nav class="navbar">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4">
            <button class="btn btn-ghost" id="sidebar-toggle">
              <span>☰</span>
            </button>
            <h2 class="text-xl font-semibold" id="page-title">Dashboard</h2>
          </div>
          
          <div class="flex items-center gap-4">
            <button class="btn btn-ghost">
              <span>🔔</span>
              <span class="sr-only">Notifications</span>
            </button>
            
            <button class="btn btn-ghost">
              <span>⚙️</span>
              <span class="sr-only">Settings</span>
            </button>
          </div>
        </div>
      </nav>
    `;
  }

  mount() {
    const sidebarToggle = document.getElementById('sidebar-toggle');
    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', () => {
        this.sidebar.toggle();
      });
    }
  }

  updateTitle(title) {
    const titleElement = document.getElementById('page-title');
    if (titleElement) {
      titleElement.textContent = title;
    }
  }
}
