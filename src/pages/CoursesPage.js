import { Sidebar } from '../components/Sidebar.js';
import { Navbar } from '../components/Navbar.js';
import { getCourses, addCourse } from '../database.js';

export class CoursesPage {
  constructor() {
    this.sidebar = new Sidebar();
    this.navbar = new Navbar(this.sidebar);
    this.courses = getCourses();
    this.filteredCourses = this.courses;
    this.showModal = false;
    this.selectedCourse = null;
  }

  render() {
    return `
      ${this.sidebar.render()}
      <div class="main-content ${this.sidebar.isOpen ? '' : 'sidebar-closed'}">
        ${this.navbar.render()}
        <main class="container py-8 fade-in">
          <div class="flex items-center justify-between mb-8">
            <div>
              <h1 class="text-3xl font-bold mb-2">Course Management</h1>
              <p class="text-secondary">Browse and manage available courses</p>
            </div>
            <button class="btn btn-primary" onclick="window.coursesPage.openModal()">
              <span>📚</span>
              Add Course
            </button>
          </div>

          <div class="card mb-6">
            <div class="flex flex-col md:flex-row gap-4">
              <div class="flex-1">
                <input type="text" 
                       id="search-input" 
                       class="input" 
                       placeholder="Search courses..."
                       onkeyup="window.coursesPage.filterCourses()">
              </div>
              <select id="level-filter" class="input md:w-48" onchange="window.coursesPage.filterCourses()">
                <option value="">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <select id="tech-filter" class="input md:w-48" onchange="window.coursesPage.filterCourses()">
                <option value="">All Technologies</option>
                <option value="React">React</option>
                <option value="Vue">Vue</option>
                <option value="Angular">Angular</option>
                <option value="JavaScript">JavaScript</option>
                <option value="TypeScript">TypeScript</option>
                <option value="Node.js">Node.js</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${this.filteredCourses.map(course => `
              <div class="card hover:scale-105 transition-transform cursor-pointer"
                   onclick="window.coursesPage.viewCourse(${course.id})">
                <img src="${course.image}" alt="${course.title}" class="w-full h-48 object-cover rounded-lg mb-4">
                
                <div class="flex items-start justify-between mb-3">
                  <h3 class="font-bold text-lg text-primary">${course.title}</h3>
                  <span class="text-2xl font-bold text-success">$${course.price}</span>
                </div>
                
                <p class="text-secondary text-sm mb-4 line-clamp-2">${course.description}</p>
                
                <div class="flex items-center gap-4 mb-4">
                  <div class="flex items-center gap-1">
                    <span>⭐</span>
                    <span class="font-medium">${course.rating}</span>
                  </div>
                  <div class="flex items-center gap-1">
                    <span>👥</span>
                    <span class="text-sm">${course.enrolled}</span>
                  </div>
                  <div class="flex items-center gap-1">
                    <span>⏰</span>
                    <span class="text-sm">${course.duration}</span>
                  </div>
                </div>
                
                <div class="flex items-center justify-between">
                  <div class="flex gap-2">
                    <span class="px-2 py-1 bg-primary bg-opacity-20 text-primary text-xs rounded-full">
                      ${course.level}
                    </span>
                    <span class="px-2 py-1 bg-accent bg-opacity-20 text-accent text-xs rounded-full">
                      ${course.technology}
                    </span>
                  </div>
                  <p class="text-sm text-secondary">by ${course.instructor}</p>
                </div>
              </div>
            `).join('')}
          </div>

          ${this.selectedCourse ? this.renderCourseDetail() : ''}
          ${this.showModal ? this.renderAddModal() : ''}
        </main>
      </div>
    `;
  }

  renderCourseDetail() {
    return `
      <div class="modal" onclick="window.coursesPage.closeCourseDetail(event)">
        <div class="modal-content max-w-4xl" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold">Course Details</h2>
            <button class="btn btn-ghost" onclick="window.coursesPage.closeCourseDetail()">✕</button>
          </div>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <img src="${this.selectedCourse.image}" alt="${this.selectedCourse.title}" 
                   class="w-full h-64 object-cover rounded-lg mb-6">
              
              <div class="space-y-4">
                <div>
                  <h4 class="font-semibold mb-2">Course Curriculum</h4>
                  <div class="space-y-2">
                    <div class="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                      <span class="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs">1</span>
                      <span>Introduction to ${this.selectedCourse.technology}</span>
                    </div>
                    <div class="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                      <span class="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs">2</span>
                      <span>Setting up Development Environment</span>
                    </div>
                    <div class="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                      <span class="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs">3</span>
                      <span>Building Your First Project</span>
                    </div>
                    <div class="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                      <span class="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs">4</span>
                      <span>Advanced Concepts & Best Practices</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold mb-4">${this.selectedCourse.title}</h3>
              <p class="text-secondary mb-6">${this.selectedCourse.description}</p>
              
              <div class="space-y-4 mb-6">
                <div class="flex items-center justify-between">
                  <span class="font-medium">Instructor:</span>
                  <span class="text-primary">${this.selectedCourse.instructor}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="font-medium">Duration:</span>
                  <span>${this.selectedCourse.duration}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="font-medium">Level:</span>
                  <span class="px-2 py-1 bg-primary bg-opacity-20 text-primary rounded-full text-sm">
                    ${this.selectedCourse.level}
                  </span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="font-medium">Technology:</span>
                  <span class="px-2 py-1 bg-accent bg-opacity-20 text-accent rounded-full text-sm">
                    ${this.selectedCourse.technology}
                  </span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="font-medium">Students Enrolled:</span>
                  <span>${this.selectedCourse.enrolled}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="font-medium">Rating:</span>
                  <span class="flex items-center gap-1">
                    <span>⭐</span>
                    <span>${this.selectedCourse.rating}</span>
                  </span>
                </div>
              </div>
              
              <div class="flex items-center justify-between mb-6">
                <span class="text-3xl font-bold text-success">$${this.selectedCourse.price}</span>
                <button class="btn btn-primary">
                  <span>📚</span>
                  Enroll Now
                </button>
              </div>
              
              <div class="p-4 bg-secondary rounded-lg">
                <h4 class="font-semibold mb-2">What you'll learn:</h4>
                <ul class="space-y-1 text-sm">
                  <li class="flex items-center gap-2">
                    <span class="text-success">✓</span>
                    Master ${this.selectedCourse.technology} fundamentals
                  </li>
                  <li class="flex items-center gap-2">
                    <span class="text-success">✓</span>
                    Build real-world projects
                  </li>
                  <li class="flex items-center gap-2">
                    <span class="text-success">✓</span>
                    Learn industry best practices
                  </li>
                  <li class="flex items-center gap-2">
                    <span class="text-success">✓</span>
                    Get hands-on experience
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderAddModal() {
    return `
      <div class="modal" onclick="window.coursesPage.closeModal(event)">
        <div class="modal-content" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold">Add New Course</h2>
            <button class="btn btn-ghost" onclick="window.coursesPage.closeModal()">✕</button>
          </div>
          
          <form id="course-form" class="space-y-4">
            <div class="form-group">
              <label class="form-label">Course Title</label>
              <input type="text" id="course-title" class="input" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea id="course-description" class="input" rows="3" required></textarea>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Instructor</label>
                <input type="text" id="course-instructor" class="input" required>
              </div>
              
              <div class="form-group">
                <label class="form-label">Duration</label>
                <input type="text" id="course-duration" class="input" placeholder="e.g., 8 weeks" required>
              </div>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Level</label>
                <select id="course-level" class="input" required>
                  <option value="">Select Level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              
              <div class="form-group">
                <label class="form-label">Technology</label>
                <select id="course-technology" class="input" required>
                  <option value="">Select Technology</option>
                  <option value="React">React</option>
                  <option value="Vue">Vue</option>
                  <option value="Angular">Angular</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="TypeScript">TypeScript</option>
                  <option value="Node.js">Node.js</option>
                </select>
              </div>
            </div>
            
            <div class="form-group">
              <label class="form-label">Price ($)</label>
              <input type="number" id="course-price" class="input" step="0.01" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Image URL</label>
              <input type="url" id="course-image" class="input" placeholder="https://example.com/image.jpg">
            </div>
            
            <div class="flex justify-end gap-4 pt-4">
              <button type="button" class="btn btn-secondary" onclick="window.coursesPage.closeModal()">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary">
                Add Course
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
    this.navbar.updateTitle('Courses');
    
    // Make methods globally available
    window.coursesPage = this;
    
    // Setup form handler if modal is open
    if (this.showModal) {
      const form = document.getElementById('course-form');
      if (form) {
        form.addEventListener('submit', this.handleSubmit.bind(this));
      }
    }
  }

  filterCourses() {
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
    const levelFilter = document.getElementById('level-filter')?.value || '';
    const techFilter = document.getElementById('tech-filter')?.value || '';
    
    this.filteredCourses = this.courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm) ||
                           course.description.toLowerCase().includes(searchTerm) ||
                           course.instructor.toLowerCase().includes(searchTerm);
      const matchesLevel = !levelFilter || course.level === levelFilter;
      const matchesTech = !techFilter || course.technology === techFilter;
      return matchesSearch && matchesLevel && matchesTech;
    });
    
    this.updateCourseGrid();
  }

  updateCourseGrid() {
    const grid = document.querySelector('.grid.grid-cols-1.md\\:grid-cols-2');
    if (grid) {
      grid.innerHTML = this.filteredCourses.map(course => `
        <div class="card hover:scale-105 transition-transform cursor-pointer"
             onclick="window.coursesPage.viewCourse(${course.id})">
          <img src="${course.image}" alt="${course.title}" class="w-full h-48 object-cover rounded-lg mb-4">
          
          <div class="flex items-start justify-between mb-3">
            <h3 class="font-bold text-lg text-primary">${course.title}</h3>
            <span class="text-2xl font-bold text-success">$${course.price}</span>
          </div>
          
          <p class="text-secondary text-sm mb-4 line-clamp-2">${course.description}</p>
          
          <div class="flex items-center gap-4 mb-4">
            <div class="flex items-center gap-1">
              <span>⭐</span>
              <span class="font-medium">${course.rating}</span>
            </div>
            <div class="flex items-center gap-1">
              <span>👥</span>
              <span class="text-sm">${course.enrolled}</span>
            </div>
            <div class="flex items-center gap-1">
              <span>⏰</span>
              <span class="text-sm">${course.duration}</span>
            </div>
          </div>
          
          <div class="flex items-center justify-between">
            <div class="flex gap-2">
              <span class="px-2 py-1 bg-primary bg-opacity-20 text-primary text-xs rounded-full">
                ${course.level}
              </span>
              <span class="px-2 py-1 bg-accent bg-opacity-20 text-accent text-xs rounded-full">
                ${course.technology}
              </span>
            </div>
            <p class="text-sm text-secondary">by ${course.instructor}</p>
          </div>
        </div>
      `).join('');
    }
  }

  viewCourse(id) {
    this.selectedCourse = this.courses.find(c => c.id === id);
    this.updateUI();
  }

  closeCourseDetail(event) {
    if (!event || event.target.classList.contains('modal')) {
      this.selectedCourse = null;
      this.updateUI();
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

  handleSubmit(e) {
    e.preventDefault();
    
    const formData = {
      title: document.getElementById('course-title').value,
      description: document.getElementById('course-description').value,
      instructor: document.getElementById('course-instructor').value,
      duration: document.getElementById('course-duration').value,
      level: document.getElementById('course-level').value,
      technology: document.getElementById('course-technology').value,
      price: parseFloat(document.getElementById('course-price').value),
      enrolled: 0,
      rating: 5.0,
      image: document.getElementById('course-image').value || 'https://picsum.photos/400/250'
    };

    addCourse(formData);
    this.courses = getCourses();
    this.filteredCourses = this.courses;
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
