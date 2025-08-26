import { Sidebar } from '../components/Sidebar.js';
import { Navbar } from '../components/Navbar.js';
import { getStudents, addStudent } from '../database.js';
import { getCurrentUser } from '../auth.js';

export class UsersPage {
  constructor() {
    this.sidebar = new Sidebar();
    this.navbar = new Navbar(this.sidebar);
    this.students = getStudents();
    this.filteredStudents = this.students;
    this.showModal = false;
    this.currentUser = getCurrentUser();
  }

  render() {
    // Check if user has admin role
    if (this.currentUser?.role !== 'admin') {
      return `
        ${this.sidebar.render()}
        <div class="main-content ${this.sidebar.isOpen ? '' : 'sidebar-closed'}">
          ${this.navbar.render()}
          <main class="container py-8 fade-in">
            <div class="card text-center">
              <div class="py-12">
                <span class="text-6xl mb-4 block">🔒</span>
                <h1 class="text-2xl font-bold mb-2">Access Denied</h1>
                <p class="text-secondary">You need admin privileges to access this page.</p>
              </div>
            </div>
          </main>
        </div>
      `;
    }

    return `
      ${this.sidebar.render()}
      <div class="main-content ${this.sidebar.isOpen ? '' : 'sidebar-closed'}">
        ${this.navbar.render()}
        <main class="container py-8 fade-in">
          <div class="flex items-center justify-between mb-8">
            <div>
              <h1 class="text-3xl font-bold mb-2">User Management</h1>
              <p class="text-secondary">Manage students and course enrollments</p>
            </div>
            <button class="btn btn-primary" onclick="window.usersPage.openModal()">
              <span>👤</span>
              Add Student
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div class="stat-card">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-semibold text-secondary">Total Students</h3>
                <span class="text-2xl">👨‍🎓</span>
              </div>
              <div class="text-3xl font-bold text-primary">${this.students.length}</div>
            </div>
            
            <div class="stat-card">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-semibold text-secondary">Active Students</h3>
                <span class="text-2xl">✅</span>
              </div>
              <div class="text-3xl font-bold text-success">${this.students.filter(s => s.status === 'active').length}</div>
            </div>
            
            <div class="stat-card">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-semibold text-secondary">Completed</h3>
                <span class="text-2xl">🎓</span>
              </div>
              <div class="text-3xl font-bold text-accent">${this.students.filter(s => s.status === 'completed').length}</div>
            </div>
            
            <div class="stat-card">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-semibold text-secondary">Avg Progress</h3>
                <span class="text-2xl">📊</span>
              </div>
              <div class="text-3xl font-bold text-warning">${Math.round(this.students.reduce((sum, s) => sum + s.progress, 0) / this.students.length || 0)}%</div>
            </div>
          </div>

          <div class="card mb-6">
            <div class="flex flex-col md:flex-row gap-4">
              <div class="flex-1">
                <input type="text" 
                       id="search-input" 
                       class="input" 
                       placeholder="Search students..."
                       onkeyup="window.usersPage.filterStudents()">
              </div>
              <select id="status-filter" class="input md:w-48" onchange="window.usersPage.filterStudents()">
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="dropped">Dropped</option>
              </select>
              <select id="course-filter" class="input md:w-48" onchange="window.usersPage.filterStudents()">
                <option value="">All Courses</option>
                <option value="React Basics">React Basics</option>
                <option value="Vue Advanced">Vue Advanced</option>
                <option value="JavaScript Fundamentals">JavaScript Fundamentals</option>
                <option value="TypeScript Mastery">TypeScript Mastery</option>
              </select>
            </div>
          </div>

          <div class="card">
            <div class="overflow-x-auto">
              <table class="table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Course</th>
                    <th>Progress</th>
                    <th>Status</th>
                    <th>Enrolled</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${this.filteredStudents.map(student => `
                    <tr>
                      <td>
                        <div class="flex items-center gap-3">
                          <img src="${student.avatar}" alt="${student.name}" class="w-10 h-10 rounded-full">
                          <div>
                            <p class="font-medium text-primary">${student.name}</p>
                            <p class="text-sm text-secondary">${student.email}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span class="font-medium">${student.course}</span>
                      </td>
                      <td>
                        <div class="flex items-center gap-2">
                          <div class="w-20 h-2 bg-tertiary rounded-full overflow-hidden">
                            <div class="h-full bg-primary rounded-full" style="width: ${student.progress}%"></div>
                          </div>
                          <span class="text-sm font-medium">${student.progress}%</span>
                        </div>
                      </td>
                      <td>
                        <span class="status-badge ${
                          student.status === 'active' ? 'status-active' : 
                          student.status === 'completed' ? 'bg-accent text-white' : 'status-inactive'
                        }">
                          ${student.status}
                        </span>
                      </td>
                      <td class="text-secondary">
                        ${new Date(student.enrolledDate).toLocaleDateString()}
                      </td>
                      <td>
                        <div class="flex gap-2">
                          <button class="btn btn-ghost" onclick="window.usersPage.viewStudent(${student.id})">
                            👁️
                          </button>
                          <button class="btn btn-ghost" onclick="window.usersPage.editStudent(${student.id})">
                            ✏️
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
    return `
      <div class="modal" onclick="window.usersPage.closeModal(event)">
        <div class="modal-content" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold">Add New Student</h2>
            <button class="btn btn-ghost" onclick="window.usersPage.closeModal()">✕</button>
          </div>
          
          <form id="student-form" class="space-y-4">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" id="student-name" class="input" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" id="student-email" class="input" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Phone</label>
              <input type="tel" id="student-phone" class="input" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Course</label>
              <select id="student-course" class="input" required>
                <option value="">Select Course</option>
                <option value="React Basics">React Basics</option>
                <option value="Vue Advanced">Vue Advanced</option>
                <option value="JavaScript Fundamentals">JavaScript Fundamentals</option>
                <option value="TypeScript Mastery">TypeScript Mastery</option>
              </select>
            </div>
            
            <div class="flex justify-end gap-4 pt-4">
              <button type="button" class="btn btn-secondary" onclick="window.usersPage.closeModal()">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary">
                Add Student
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
    this.navbar.updateTitle('Users');
    
    // Make methods globally available
    window.usersPage = this;
    
    // Setup form handler if modal is open
    if (this.showModal) {
      const form = document.getElementById('student-form');
      if (form) {
        form.addEventListener('submit', this.handleSubmit.bind(this));
      }
    }
  }

  filterStudents() {
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
    const statusFilter = document.getElementById('status-filter')?.value || '';
    const courseFilter = document.getElementById('course-filter')?.value || '';
    
    this.filteredStudents = this.students.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchTerm) ||
                           student.email.toLowerCase().includes(searchTerm);
      const matchesStatus = !statusFilter || student.status === statusFilter;
      const matchesCourse = !courseFilter || student.course === courseFilter;
      return matchesSearch && matchesStatus && matchesCourse;
    });
    
    this.updateTable();
  }

  updateTable() {
    const tbody = document.querySelector('tbody');
    if (tbody) {
      tbody.innerHTML = this.filteredStudents.map(student => `
        <tr>
          <td>
            <div class="flex items-center gap-3">
              <img src="${student.avatar}" alt="${student.name}" class="w-10 h-10 rounded-full">
              <div>
                <p class="font-medium text-primary">${student.name}</p>
                <p class="text-sm text-secondary">${student.email}</p>
              </div>
            </div>
          </td>
          <td>
            <span class="font-medium">${student.course}</span>
          </td>
          <td>
            <div class="flex items-center gap-2">
              <div class="w-20 h-2 bg-tertiary rounded-full overflow-hidden">
                <div class="h-full bg-primary rounded-full" style="width: ${student.progress}%"></div>
              </div>
              <span class="text-sm font-medium">${student.progress}%</span>
            </div>
          </td>
          <td>
            <span class="status-badge ${
              student.status === 'active' ? 'status-active' : 
              student.status === 'completed' ? 'bg-accent text-white' : 'status-inactive'
            }">
              ${student.status}
            </span>
          </td>
          <td class="text-secondary">
            ${new Date(student.enrolledDate).toLocaleDateString()}
          </td>
          <td>
            <div class="flex gap-2">
              <button class="btn btn-ghost" onclick="window.usersPage.viewStudent(${student.id})">
                👁️
              </button>
              <button class="btn btn-ghost" onclick="window.usersPage.editStudent(${student.id})">
                ✏️
              </button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }

  openModal() {
    this.showModal = true;
    this.updateUI();
  }

  closeModal(event) {
    if (!event || event.target.classList.contains('modal')) {
      this.showModal = false;
      this.updateUI();
    }
  }

  viewStudent(id) {
    const student = this.students.find(s => s.id === id);
    if (student) {
      alert(`Student Details:\n\nName: ${student.name}\nEmail: ${student.email}\nPhone: ${student.phone}\nCourse: ${student.course}\nProgress: ${student.progress}%\nStatus: ${student.status}`);
    }
  }

  editStudent(id) {
    const student = this.students.find(s => s.id === id);
    if (student) {
      alert('Edit functionality would be implemented here for student: ' + student.name);
    }
  }

  handleSubmit(e) {
    e.preventDefault();
    
    const formData = {
      name: document.getElementById('student-name').value,
      email: document.getElementById('student-email').value,
      phone: document.getElementById('student-phone').value,
      course: document.getElementById('student-course').value,
      enrolledDate: new Date().toISOString(),
      status: 'active',
      progress: 0,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`
    };

    addStudent(formData);
    this.students = getStudents();
    this.filteredStudents = this.students;
    this.showModal = false;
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
