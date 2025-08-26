import { Sidebar } from '../components/Sidebar.js';
import { Navbar } from '../components/Navbar.js';
import { getProducts, getTransactions, getCourses, getStudents } from '../database.js';
import { getCurrentUser } from '../auth.js';

export class DashboardPage {
  constructor() {
    this.sidebar = new Sidebar();
    this.navbar = new Navbar(this.sidebar);
    this.currentUser = getCurrentUser();
  }

  render() {
    const products = getProducts();
    const transactions = getTransactions();
    const courses = getCourses();
    const students = getStudents();
    
    const stats = {
      totalProducts: products.length,
      lowStock: products.filter(p => p.stock < 10).length,
      totalRevenue: transactions
        .filter(t => t.status === 'completed')
        .reduce((sum, t) => sum + parseFloat(t.total), 0)
        .toFixed(2),
      totalStudents: students.length,
      activeCourses: courses.length,
      completedTransactions: transactions.filter(t => t.status === 'completed').length
    };

    return `
      ${this.sidebar.render()}
      
      <div class="main-content ${this.sidebar.isOpen ? '' : 'sidebar-closed'}">
        ${this.navbar.render()}
        
        <main class="container py-8 fade-in">
          <div class="mb-8">
            <h1 class="text-3xl font-bold mb-2">Selamat Datang, ${this.currentUser.name.split(' ')[0]}!</h1>
            <p class="text-secondary">Siap untuk menjadi developer masa depan? Mari mulai perjalananmu.</p>
          </div>
          
          <!-- Stats Grid remains the same -->
          <div class="stats-grid">
            <div class="stat-card">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-semibold text-secondary">Total Products</h3>
                <span class="text-2xl">📦</span>
              </div>
              <div class="text-3xl font-bold text-primary">${stats.totalProducts}</div>
              <p class="text-sm text-muted mt-2">Active inventory items</p>
            </div>
            <div class="stat-card">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-semibold text-secondary">Total Revenue</h3>
                <span class="text-2xl">💰</span>
              </div>
              <div class="text-3xl font-bold text-success">$${stats.totalRevenue}</div>
              <p class="text-sm text-muted mt-2">From completed transactions</p>
            </div>
            <div class="stat-card">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-semibold text-secondary">Students Enrolled</h3>
                <span class="text-2xl">👨‍🎓</span>
              </div>
              <div class="text-3xl font-bold text-primary">${stats.totalStudents}</div>
              <p class="text-sm text-muted mt-2">Active learners</p>
            </div>
            <div class="stat-card">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-semibold text-secondary">Active Courses</h3>
                <span class="text-2xl">📚</span>
              </div>
              <div class="text-3xl font-bold text-accent">${stats.activeCourses}</div>
              <p class="text-sm text-muted mt-2">Available courses</p>
            </div>
          </div>
          
          <!-- New Marketing Section -->
          <div class="card mt-8 bg-gradient-to-br from-primary/10 to-accent/10">
            <h2 class="text-2xl font-bold text-center mb-2">Mengapa FutureDev? Jadilah Developer Generasi Berikutnya.</h2>
            <p class="text-secondary text-center mb-8 max-w-2xl mx-auto">Platform kami dirancang untuk membawamu dari pemula menjadi profesional yang siap kerja, dengan memanfaatkan kekuatan AI untuk mempercepat proses belajarmu.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div class="p-4 bg-secondary rounded-lg text-center">
                <span class="text-3xl mb-2 block">🚀</span>
                <h4 class="font-semibold mb-1">Kurikulum Futuristik</h4>
                <p class="text-sm text-muted">Belajar teknologi yang tidak hanya relevan hari ini, tapi juga di masa depan.</p>
              </div>
              <div class="p-4 bg-secondary rounded-lg text-center">
                <span class="text-3xl mb-2 block">🤖</span>
                <h4 class="font-semibold mb-1">AI Sebagai Mentor</h4>
                <p class="text-sm text-muted">Gunakan AI sebagai asisten coding 24/7 untuk debug dan belajar lebih cepat.</p>
              </div>
              <div class="p-4 bg-secondary rounded-lg text-center">
                <span class="text-3xl mb-2 block">💼</span>
                <h4 class="font-semibold mb-1">Proyek Dunia Nyata</h4>
                <p class="text-sm text-muted">Bangun portofolio mengesankan dengan proyek modern yang menantang.</p>
              </div>
              <div class="p-4 bg-secondary rounded-lg text-center">
                <span class="text-3xl mb-2 block">🏆</span>
                <h4 class="font-semibold mb-1">Siap Industri</h4>
                <p class="text-sm text-muted">Lulus dengan keahlian yang paling dicari oleh perusahaan teknologi.</p>
              </div>
            </div>
          </div>

          <!-- Updated Training Goals Section -->
          <div class="card mt-8">
            <h3 class="text-xl font-semibold mb-4">🎯 Transformasi Skill Anda</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 class="font-semibold mb-3">Kuasai Fondasi & Teknologi Modern:</h4>
                <ul class="space-y-3 text-secondary">
                  <li class="flex items-start gap-3">
                    <span class="text-primary mt-1">✓</span>
                    <span><b>Bangun Website & Aplikasi Canggih</b> yang responsif dan dicari oleh industri.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="text-primary mt-1">✓</span>
                    <span><b>Master Teknologi Terpanas</b> seperti React, Vue, dan React Native untuk proyek web dan mobile.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="text-primary mt-1">✓</span>
                    <span><b>Desain Secepat Kilat</b> dengan Tailwind CSS dan ciptakan antarmuka profesional dengan mudah.</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 class="font-semibold mb-3">Jadikan AI sebagai Kekuatan Super Anda:</h4>
                <ul class="space-y-3 text-secondary">
                  <li class="flex items-start gap-3">
                    <span class="text-accent mt-1">🤖</span>
                    <span><b>Akselerasi Proyek</b> dengan struktur kode yang dibuat otomatis oleh AI.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="text-accent mt-1">🤖</span>
                    <span><b>Wujudkan Desain Kompleks</b> dalam hitungan detik, dari komponen UI hingga layout.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="text-accent mt-1">🤖</span>
                    <span><b>Temukan & Perbaiki Bug 10x Lebih Cepat</b>, dan fokus pada logika, bukan kode rutin.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <!-- Recent Activity remains the same -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <div class="card">
              <h3 class="text-xl font-semibold mb-4">Recent Transactions</h3>
              <div class="space-y-3">
                ${transactions.slice(0, 5).map(transaction => `
                  <div class="flex items-center justify-between p-3 bg-secondary rounded-lg">
                    <div>
                      <p class="font-medium">${transaction.productName}</p>
                      <p class="text-sm text-secondary">${transaction.customerName}</p>
                    </div>
                    <div class="text-right">
                      <p class="font-bold text-success">$${transaction.total}</p>
                      <span class="status-badge ${transaction.status === 'completed' ? 'status-active' : 'status-inactive'}">
                        ${transaction.status}
                      </span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
            
            <div class="card">
              <h3 class="text-xl font-semibold mb-4">Popular Courses</h3>
              <div class="space-y-3">
                ${courses.slice(0, 5).map(course => `
                  <div class="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                    <img src="${course.image}" alt="${course.title}" class="w-12 h-12 rounded-lg object-cover">
                    <div class="flex-1">
                      <p class="font-medium">${course.title}</p>
                      <p class="text-sm text-secondary">${course.enrolled} students</p>
                    </div>
                    <div class="text-right">
                      <p class="font-bold">$${course.price}</p>
                      <p class="text-sm text-primary">⭐ ${course.rating}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </main>
      </div>
    `;
  }

  mount() {
    this.sidebar.mount();
    this.navbar.mount();
    this.navbar.updateTitle('Dashboard');
  }
}
