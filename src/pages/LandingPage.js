export class LandingPage {
  constructor() {}

  render() {
    return `
      <div class="futuristic-bg text-white">
        <!-- Header -->
        <header class="container py-4 flex justify-between items-center sticky top-0 z-50 bg-bg-primary/80 backdrop-blur-sm">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span class="text-xl">🚀</span>
            </div>
            <h1 class="font-bold text-lg">FutureDev</h1>
          </div>
          <button class="btn btn-primary" onclick="window.navigate('/login')">
            Mulai Transformasi
          </button>
        </header>

        <!-- Hero Section -->
        <section class="text-center py-24 px-4">
          <span class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium mb-4 inline-block">
            Satu-Satunya Pelatihan Web & AI yang Anda Butuhkan
          </span>
          <h1 class="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Dominasi Industri Teknologi dengan Skill <span class="text-primary">Web & AI</span>
          </h1>
          <p class="text-lg text-secondary max-w-3xl mx-auto mb-8">
            Jangan hanya belajar coding, ciptakan masa depan. Platform kami menggabungkan React, Vue, dan AI untuk menjadikan Anda developer yang tak tergantikan dan siap kerja dalam 6 minggu.
          </p>
          <div class="flex justify-center items-center gap-4">
            <button class="btn btn-primary text-lg px-8 py-4" onclick="window.navigate('/login')">
              Ambil Kursi Anda Sekarang
            </button>
          </div>
        </section>

        <!-- "What You Will Build" Section -->
        <section class="container py-20">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold">Bukan Sekadar Teori, Ini yang Akan Anda Bangun</h2>
            <p class="text-secondary max-w-2xl mx-auto">Lihat portofolio level industri yang akan Anda miliki setelah lulus dari program ini.</p>
          </div>
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="project-card">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1470&auto=format&fit=crop" alt="Futuristic Dashboard Project" class="project-image">
              <div class="project-overlay">
                <h3 class="font-bold text-xl">Dashboard Analitik Futuristik</h3>
                <p class="text-sm">React, TypeScript, Chart.js</p>
              </div>
            </div>
            <div class="project-card">
              <img src="https://images.unsplash.com/photo-1614098512499-978d1fr77b0d?q=80&w=1374&auto=format&fit=crop" alt="Mobile App Project" class="project-image">
              <div class="project-overlay">
                <h3 class="font-bold text-xl">Aplikasi Mobile E-Commerce</h3>
                <p class="text-sm">React Native, Tailwind RN</p>
              </div>
            </div>
            <div class="project-card">
              <img src="https://images.unsplash.com/photo-1542744095-291d1f67b221?q=80&w=1470&auto=format&fit=crop" alt="Startup Landing Page Project" class="project-image">
              <div class="project-overlay">
                <h3 class="font-bold text-xl">Landing Page Startup Modern</h3>
                <p class="text-sm">Vue 3, Tailwind CSS, Framer Motion</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Why FutureDev Section -->
        <section class="bg-secondary py-20">
            <div class="container">
                <div class="text-center mb-12">
                    <h2 class="text-3xl font-bold">Mengapa FutureDev adalah Pilihan Terbaik?</h2>
                    <p class="text-muted max-w-2xl mx-auto">Kami tidak hanya mengajar, kami membentuk developer elit masa depan.</p>
                </div>
                <div class="grid md:grid-cols-3 gap-8 text-center">
                    <div class="card">
                        <span class="text-4xl mb-4 block">🚀</span>
                        <h3 class="font-bold text-xl mb-2">Kurikulum Terdepan</h3>
                        <p class="text-secondary">Belajar teknologi yang paling dicari industri saat ini, bukan materi usang.</p>
                    </div>
                    <div class="card">
                        <span class="text-4xl mb-4 block">🤖</span>
                        <h3 class="font-bold text-xl mb-2">Mentor AI Pribadi 24/7</h3>
                        <p class="text-secondary">Akselerasi belajar Anda dengan bantuan AI untuk debugging, ide, dan optimasi kode.</p>
                    </div>
                    <div class="card">
                        <span class="text-4xl mb-4 block">💼</span>
                        <h3 class="font-bold text-xl mb-2">Portofolio Pemenang</h3>
                        <p class="text-secondary">Lulus dengan 3 proyek nyata yang akan membuat recruiter terkesan.</p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Curriculum Section -->
        <section class="container py-20">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold">Peta Jalan Anda Menuju Mastery dalam 6 Minggu</h2>
            <p class="text-secondary">Kurikulum intensif yang dirancang untuk hasil maksimal.</p>
          </div>
          <div class="space-y-4">
            ${this.renderCurriculum()}
          </div>
        </section>

        <!-- Final CTA -->
        <section class="container text-center py-20">
          <h2 class="text-4xl font-bold mb-4">Investasi Terbaik adalah Diri Anda Sendiri.</h2>
          <p class="text-secondary mb-8 max-w-2xl mx-auto">Kesempatan tidak datang dua kali. Ambil langkah pertama menuju karier impian Anda dan bergabunglah dengan komunitas developer elit.</p>
          <button class="btn btn-primary text-lg px-8 py-4" onclick="window.navigate('/login')">
            Daftar & Klaim Bonus Pendaftaran
          </button>
        </section>

        <!-- Footer -->
        <footer class="text-center py-8 border-t border-border">
          <p class="text-secondary">&copy; 2025 FutureDev. Dibangun dengan ☕ dan AI. All rights reserved.</p>
        </footer>
      </div>
    `;
  }

  renderCurriculum() {
    const curriculum = [
      { week: 1, title: 'Dasar Web & AI Prompting', focus: 'Membangun pondasi HTML, CSS, JS dan seni bertanya pada AI.', icon: '🌱' },
      { week: 2, title: 'React & Tailwind: The Perfect Duo', focus: 'Membangun UI modern dan responsif dengan komponen React.', icon: '⚙️' },
      { week: 3, title: 'Desain Futuristik dengan UI Library', focus: 'Mengintegrasikan Chakra/Shadcn untuk UI profesional sekelas enterprise.', icon: '🎨' },
      { week: 4, title: 'Ekosistem Vue 3', focus: 'Menguasai Composition API dan membangun aplikasi dinamis.', icon: '🌐' },
      { week: 5, title: 'Go Mobile with React Native', focus: 'Mengubah skill web Anda menjadi aplikasi iOS dan Android.', icon: '📱' },
      { week: 6, title: 'Proyek Akhir: Futuristic Dashboard', focus: 'Menggabungkan semua skill untuk membangun portofolio utama Anda.', icon: '💻' }
    ];

    return curriculum.map(item => `
      <div class="card bg-secondary/50 border border-border">
        <details>
          <summary class="flex items-center justify-between cursor-pointer list-none">
            <div class="flex items-center gap-4">
              <span class="text-2xl">${item.icon}</span>
              <div>
                <h4 class="font-bold text-lg text-primary">Minggu ${item.week}: ${item.title}</h4>
                <p class="text-sm text-secondary">${item.focus}</p>
              </div>
            </div>
            <span class="text-2xl transform transition-transform duration-300 group-open:rotate-180">›</span>
          </summary>
          <div class="pt-4 mt-4 border-t border-border text-secondary">
            <p>Aktivitas minggu ini mencakup tantangan coding, proyek mini, dan sesi debugging dengan AI untuk memastikan Anda benar-benar memahami materi sebelum melanjutkan ke tahap berikutnya.</p>
          </div>
        </details>
      </div>
    `).join('');
  }

  mount() {
    // No complex mounting logic needed for this static page
  }
}
