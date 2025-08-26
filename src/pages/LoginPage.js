import { login } from '../auth.js';

export class LoginPage {
  constructor() {
    this.isLoading = false;
    this.error = '';
  }

  render() {
    return `
      <div class="min-h-screen futuristic-bg flex items-center justify-center px-4">
        <div class="w-full max-w-md">
          <div class="card glow-effect">
            <div class="text-center mb-8">
              <div class="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                <span class="text-2xl">🚀</span>
              </div>
              <h1 class="text-3xl font-bold mb-2">Welcome to FutureDev</h1>
              <p class="text-secondary">Pelatihan Junior Web/Mobile Developer</p>
            </div>
            
            <form id="login-form" class="space-y-6">
              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" 
                       id="email" 
                       class="input" 
                       placeholder="Enter your email"
                       required>
              </div>
              
              <div class="form-group">
                <label class="form-label">Password</label>
                <input type="password" 
                       id="password" 
                       class="input" 
                       placeholder="Enter your password"
                       required>
              </div>
              
              ${this.error ? `<div class="form-error">${this.error}</div>` : ''}
              
              <button type="submit" 
                      class="btn btn-primary w-full"
                      ${this.isLoading ? 'disabled' : ''}>
                ${this.isLoading ? '<span class="loading"></span>' : '<span>🔑</span>'}
                ${this.isLoading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
            
            <div class="mt-8 p-4 bg-secondary rounded-lg">
              <h3 class="font-semibold mb-3">Demo Accounts:</h3>
              <div class="space-y-2 text-sm">
                <div>
                  <strong>Admin:</strong> admin@admin.com / admin
                </div>
                <div>
                  <strong>User:</strong> user@user.com / user
                </div>
              </div>
            </div>
            
            <div class="mt-6 text-center">
              <h3 class="font-semibold mb-2">🔧 Teknologi yang Dipakai</h3>
              <div class="flex flex-wrap justify-center gap-2 text-sm">
                <span class="px-2 py-1 bg-tertiary rounded">React</span>
                <span class="px-2 py-1 bg-tertiary rounded">Vue</span>
                <span class="px-2 py-1 bg-tertiary rounded">React Native</span>
                <span class="px-2 py-1 bg-tertiary rounded">Tailwind CSS</span>
                <span class="px-2 py-1 bg-tertiary rounded">TypeScript</span>
                <span class="px-2 py-1 bg-tertiary rounded">Generative AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  mount() {
    const form = document.getElementById('login-form');
    if (form) {
      form.addEventListener('submit', this.handleLogin.bind(this));
    }
  }

  async handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    this.isLoading = true;
    this.error = '';
    this.updateUI();
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const result = login(email, password);
    
    if (result.success) {
      window.navigate('/dashboard');
    } else {
      this.error = result.error;
      this.isLoading = false;
      this.updateUI();
    }
  }

  updateUI() {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  }
}
