import { Sidebar } from '../components/Sidebar.js';
import { Navbar } from '../components/Navbar.js';
import { getProducts, addTransaction } from '../database.js';

export class POSPage {
  constructor() {
    this.sidebar = new Sidebar();
    this.navbar = new Navbar(this.sidebar);
    this.products = getProducts().filter(p => p.stock > 0);
    this.cart = [];
    this.total = 0;
    this.searchTerm = '';
  }

  render() {
    return `
      ${this.sidebar.render()}
      <div class="main-content ${this.sidebar.isOpen ? '' : 'sidebar-closed'}">
        ${this.navbar.render()}
        <main class="container py-8 fade-in">
          <div class="mb-8">
            <h1 class="text-3xl font-bold mb-2">POS System</h1>
            <p class="text-secondary">Point of Sale - Process transactions quickly</p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Products Section -->
            <div class="lg:col-span-2">
              <div class="card">
                <div class="flex items-center justify-between mb-6">
                  <h2 class="text-xl font-semibold">Products</h2>
                  <div class="flex-1 max-w-md ml-4">
                    <input type="text" 
                           id="product-search" 
                           class="input" 
                           placeholder="Search products..."
                           onkeyup="window.posPage.filterProducts()">
                  </div>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
                  ${this.getFilteredProducts().map(product => `
                    <div class="border border-border rounded-lg p-4 hover:border-primary transition-colors cursor-pointer"
                         onclick="window.posPage.addToCart(${product.id})">
                      <img src="${product.image}" alt="${product.name}" class="w-full h-32 object-cover rounded-lg mb-3">
                      <h3 class="font-medium text-primary mb-1">${product.name}</h3>
                      <p class="text-sm text-secondary mb-2">${product.category}</p>
                      <div class="flex justify-between items-center">
                        <span class="font-bold text-success">$${product.price}</span>
                        <span class="text-sm text-muted">${product.stock} in stock</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Cart Section -->
            <div class="card">
              <h2 class="text-xl font-semibold mb-6">Shopping Cart</h2>
              
              <div class="space-y-3 mb-6 max-h-64 overflow-y-auto">
                ${this.cart.length === 0 ? `
                  <div class="text-center py-8">
                    <span class="text-4xl mb-4 block">🛒</span>
                    <p class="text-secondary">Cart is empty</p>
                    <p class="text-sm text-muted">Add products to start</p>
                  </div>
                ` : this.cart.map(item => `
                  <div class="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                    <img src="${item.image}" alt="${item.name}" class="w-12 h-12 rounded-lg object-cover">
                    <div class="flex-1">
                      <p class="font-medium text-sm">${item.name}</p>
                      <p class="text-xs text-secondary">$${item.price} each</p>
                    </div>
                    <div class="flex items-center gap-2">
                      <button class="btn btn-ghost text-sm" onclick="window.posPage.updateQuantity(${item.id}, ${item.quantity - 1})">
                        −
                      </button>
                      <span class="font-medium">${item.quantity}</span>
                      <button class="btn btn-ghost text-sm" onclick="window.posPage.updateQuantity(${item.id}, ${item.quantity + 1})">
                        +
                      </button>
                    </div>
                    <button class="btn btn-ghost text-error" onclick="window.posPage.removeFromCart(${item.id})">
                      🗑️
                    </button>
                  </div>
                `).join('')}
              </div>

              ${this.cart.length > 0 ? `
                <div class="border-t border-border pt-4">
                  <div class="flex justify-between items-center mb-4">
                    <span class="font-semibold">Total:</span>
                    <span class="text-2xl font-bold text-primary">$${this.total.toFixed(2)}</span>
                  </div>
                  
                  <div class="space-y-3">
                    <input type="text" 
                           id="customer-name" 
                           class="input" 
                           placeholder="Customer Name">
                    
                    <input type="email" 
                           id="customer-email" 
                           class="input" 
                           placeholder="Customer Email (optional)">
                    
                    <div class="flex gap-2">
                      <button class="btn btn-secondary flex-1" onclick="window.posPage.clearCart()">
                        Clear
                      </button>
                      <button class="btn btn-primary flex-1" onclick="window.posPage.processPayment()">
                        💳 Pay
                      </button>
                    </div>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        </main>
      </div>
    `;
  }

  mount() {
    this.sidebar.mount();
    this.navbar.mount();
    this.navbar.updateTitle('POS System');
    
    // Make methods globally available
    window.posPage = this;
  }

  getFilteredProducts() {
    if (!this.searchTerm) return this.products;
    
    return this.products.filter(product =>
      product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  filterProducts() {
    this.searchTerm = document.getElementById('product-search')?.value || '';
    this.updateProductGrid();
  }

  addToCart(productId) {
    const product = this.products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = this.cart.find(item => item.id === productId);
    
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        existingItem.quantity += 1;
      }
    } else {
      this.cart.push({
        ...product,
        quantity: 1
      });
    }
    
    this.calculateTotal();
    this.updateUI();
  }

  updateQuantity(productId, newQuantity) {
    const product = this.products.find(p => p.id === productId);
    const cartItem = this.cart.find(item => item.id === productId);
    
    if (!cartItem) return;
    
    if (newQuantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    
    if (newQuantity <= product.stock) {
      cartItem.quantity = newQuantity;
      this.calculateTotal();
      this.updateUI();
    }
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.calculateTotal();
    this.updateUI();
  }

  clearCart() {
    this.cart = [];
    this.total = 0;
    this.updateUI();
  }

  calculateTotal() {
    this.total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  processPayment() {
    const customerName = document.getElementById('customer-name')?.value;
    const customerEmail = document.getElementById('customer-email')?.value;
    
    if (!customerName) {
      alert('Please enter customer name');
      return;
    }

    // Process each item as a separate transaction
    this.cart.forEach(item => {
      addTransaction({
        productId: item.id,
        productName: item.name,
        quantity: item.quantity,
        price: item.price,
        total: (item.price * item.quantity).toFixed(2),
        customerName,
        customerEmail: customerEmail || '',
        status: 'completed'
      });
    });

    alert(`Payment processed successfully!\nTotal: $${this.total.toFixed(2)}\nCustomer: ${customerName}`);
    
    this.clearCart();
  }

  updateProductGrid() {
    const grid = document.querySelector('.grid.grid-cols-1.md\\:grid-cols-2');
    if (grid) {
      grid.innerHTML = this.getFilteredProducts().map(product => `
        <div class="border border-border rounded-lg p-4 hover:border-primary transition-colors cursor-pointer"
             onclick="window.posPage.addToCart(${product.id})">
          <img src="${product.image}" alt="${product.name}" class="w-full h-32 object-cover rounded-lg mb-3">
          <h3 class="font-medium text-primary mb-1">${product.name}</h3>
          <p class="text-sm text-secondary mb-2">${product.category}</p>
          <div class="flex justify-between items-center">
            <span class="font-bold text-success">$${product.price}</span>
            <span class="text-sm text-muted">${product.stock} in stock</span>
          </div>
        </div>
      `).join('');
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
