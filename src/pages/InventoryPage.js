import { Sidebar } from '../components/Sidebar.js';
import { Navbar } from '../components/Navbar.js';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../database.js';

export class InventoryPage {
  constructor() {
    this.sidebar = new Sidebar();
    this.navbar = new Navbar(this.sidebar);
    this.products = getProducts();
    this.filteredProducts = this.products;
    this.showModal = false;
    this.editingProduct = null;
  }

  render() {
    return `
      ${this.sidebar.render()}
      <div class="main-content ${this.sidebar.isOpen ? '' : 'sidebar-closed'}">
        ${this.navbar.render()}
        <main class="container py-8 fade-in">
          <div class="flex items-center justify-between mb-8">
            <div>
              <h1 class="text-3xl font-bold mb-2">Inventory Management</h1>
              <p class="text-secondary">Manage your products and stock levels</p>
            </div>
            <button class="btn btn-primary" onclick="window.inventoryPage.openModal()">
              <span>➕</span>
              Add Product
            </button>
          </div>

          <div class="card mb-6">
            <div class="flex flex-col md:flex-row gap-4">
              <div class="flex-1">
                <input type="text" 
                       id="search-input" 
                       class="input" 
                       placeholder="Search products..."
                       onkeyup="window.inventoryPage.filterProducts()">
              </div>
              <select id="category-filter" class="input md:w-48" onchange="window.inventoryPage.filterProducts()">
                <option value="">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Books">Books</option>
                <option value="Courses">Courses</option>
                <option value="Software">Software</option>
                <option value="Hardware">Hardware</option>
              </select>
            </div>
          </div>

          <div class="card">
            <div class="overflow-x-auto">
              <table class="table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${this.filteredProducts.map(product => `
                    <tr>
                      <td>
                        <div class="flex items-center gap-3">
                          <img src="${product.image}" alt="${product.name}" class="w-12 h-12 rounded-lg object-cover">
                          <div>
                            <p class="font-medium text-primary">${product.name}</p>
                            <p class="text-sm text-secondary">#${product.id}</p>
                          </div>
                        </div>
                      </td>
                      <td>${product.category}</td>
                      <td class="font-semibold">$${product.price}</td>
                      <td>
                        <span class="font-semibold ${product.stock < 10 ? 'text-warning' : 'text-success'}">
                          ${product.stock}
                        </span>
                      </td>
                      <td>
                        <span class="status-badge ${product.stock > 0 ? 'status-active' : 'status-inactive'}">
                          ${product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td>
                        <div class="flex gap-2">
                          <button class="btn btn-ghost" onclick="window.inventoryPage.editProduct(${product.id})">
                            ✏️
                          </button>
                          <button class="btn btn-ghost text-error" onclick="window.inventoryPage.deleteProduct(${product.id})">
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
          
          ${this.showModal ? this.renderModal() : ''}
        </main>
      </div>
    `;
  }

  renderModal() {
    const isEditing = this.editingProduct !== null;
    const product = isEditing ? this.editingProduct : {};
    
    return `
      <div class="modal" onclick="window.inventoryPage.closeModal(event)">
        <div class="modal-content" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold">${isEditing ? 'Edit' : 'Add'} Product</h2>
            <button class="btn btn-ghost" onclick="window.inventoryPage.closeModal()">✕</button>
          </div>
          
          <form id="product-form" class="space-y-4">
            <div class="form-group">
              <label class="form-label">Product Name</label>
              <input type="text" id="product-name" class="input" value="${product.name || ''}" required>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Category</label>
                <select id="product-category" class="input" required>
                  <option value="">Select Category</option>
                  <option value="Electronics" ${product.category === 'Electronics' ? 'selected' : ''}>Electronics</option>
                  <option value="Books" ${product.category === 'Books' ? 'selected' : ''}>Books</option>
                  <option value="Courses" ${product.category === 'Courses' ? 'selected' : ''}>Courses</option>
                  <option value="Software" ${product.category === 'Software' ? 'selected' : ''}>Software</option>
                  <option value="Hardware" ${product.category === 'Hardware' ? 'selected' : ''}>Hardware</option>
                </select>
              </div>
              
              <div class="form-group">
                <label class="form-label">Price ($)</label>
                <input type="number" id="product-price" class="input" step="0.01" value="${product.price || ''}" required>
              </div>
            </div>
            
            <div class="form-group">
              <label class="form-label">Stock Quantity</label>
              <input type="number" id="product-stock" class="input" value="${product.stock || ''}" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea id="product-description" class="input" rows="3" placeholder="Product description">${product.description || ''}</textarea>
            </div>
            
            <div class="form-group">
              <label class="form-label">Image URL</label>
              <input type="url" id="product-image" class="input" value="${product.image || ''}" placeholder="https://example.com/image.jpg">
            </div>
            
            <div class="flex justify-end gap-4 pt-4">
              <button type="button" class="btn btn-secondary" onclick="window.inventoryPage.closeModal()">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary">
                ${isEditing ? 'Update' : 'Add'} Product
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  mount() {
    this.sidebar.mount();
    this.navbar.mount();
    this.navbar.updateTitle('Inventory');
    
    // Make methods globally available
    window.inventoryPage = this;
    
    // Setup form handler if modal is open
    if (this.showModal) {
      const form = document.getElementById('product-form');
      if (form) {
        form.addEventListener('submit', this.handleSubmit.bind(this));
      }
    }
  }

  filterProducts() {
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('category-filter')?.value || '';
    
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                           product.description.toLowerCase().includes(searchTerm);
      const matchesCategory = !categoryFilter || product.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
    
    this.updateTable();
  }

  updateTable() {
    const tbody = document.querySelector('tbody');
    if (tbody) {
      tbody.innerHTML = this.filteredProducts.map(product => `
        <tr>
          <td>
            <div class="flex items-center gap-3">
              <img src="${product.image}" alt="${product.name}" class="w-12 h-12 rounded-lg object-cover">
              <div>
                <p class="font-medium text-primary">${product.name}</p>
                <p class="text-sm text-secondary">#${product.id}</p>
              </div>
            </div>
          </td>
          <td>${product.category}</td>
          <td class="font-semibold">$${product.price}</td>
          <td>
            <span class="font-semibold ${product.stock < 10 ? 'text-warning' : 'text-success'}">
              ${product.stock}
            </span>
          </td>
          <td>
            <span class="status-badge ${product.stock > 0 ? 'status-active' : 'status-inactive'}">
              ${product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </td>
          <td>
            <div class="flex gap-2">
              <button class="btn btn-ghost" onclick="window.inventoryPage.editProduct(${product.id})">
                ✏️
              </button>
              <button class="btn btn-ghost text-error" onclick="window.inventoryPage.deleteProduct(${product.id})">
                🗑️
              </button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }

  openModal() {
    this.showModal = true;
    this.editingProduct = null;
    this.updateUI();
  }

  closeModal(event) {
    if (!event || event.target.classList.contains('modal')) {
      this.showModal = false;
      this.editingProduct = null;
      this.updateUI();
    }
  }

  editProduct(id) {
    this.editingProduct = this.products.find(p => p.id === id);
    this.showModal = true;
    this.updateUI();
  }

  deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
      this.products = getProducts();
      this.filterProducts();
    }
  }

  handleSubmit(e) {
    e.preventDefault();
    
    const formData = {
      name: document.getElementById('product-name').value,
      category: document.getElementById('product-category').value,
      price: parseFloat(document.getElementById('product-price').value),
      stock: parseInt(document.getElementById('product-stock').value),
      description: document.getElementById('product-description').value,
      image: document.getElementById('product-image').value || 'https://picsum.photos/300/300'
    };

    if (this.editingProduct) {
      updateProduct(this.editingProduct.id, formData);
    } else {
      addProduct(formData);
    }

    this.products = getProducts();
    this.filteredProducts = this.products;
    this.showModal = false;
    this.editingProduct = null;
    this.updateUI();
  }

  updateUI() {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.mount();
    }
  }
}
