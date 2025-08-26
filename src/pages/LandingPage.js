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

        <!-- New Pricing Section -->
        <section id="pricing" class="container py-20">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold">Paket Pelatihan Premium</h2>
            <p class="text-secondary max-w-2xl mx-auto">Pilih jalur yang paling sesuai dengan tujuan karier Anda. Investasi untuk masa depan Anda dimulai di sini.</p>
          </div>
          ${this.renderPricingPackages()}
        </section>
        
        <!-- WhatsApp Consultation Section -->
        <section class="container text-center py-12">
          <div class="card bg-secondary/50 border border-primary/50 p-8">
            <h3 class="text-2xl font-bold mb-3">Masih Ragu atau Punya Pertanyaan?</h3>
            <p class="text-secondary mb-6">Tim kami siap membantu Anda memilih paket terbaik dan menjawab semua pertanyaan Anda. <br>Jangan ragu untuk menghubungi kami!</p>
            <a href="https://wa.me/6281234567890?text=Halo,%20saya%20tertarik%20dengan%20pelatihan%20FutureDev%20dan%20ingin%20berkonsultasi." 
               target="_blank" 
               class="btn btn-primary text-lg px-8 py-3 bg-green-500 hover:bg-green-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              Konsultasi Gratis via WhatsApp
            </a>
            <p class="text-xs text-muted mt-3">PS: Ganti nomor WhatsApp di kode.</p>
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
          <h2 class="text-4xl font-bold mb-4">Siap Menjadi Developer Premium?</h2>
          <p class="text-secondary mb-8 max-w-2xl mx-auto">Kesempatan tidak datang dua kali. Ambil langkah pertama menuju karier impian Anda dan bergabunglah dengan komunitas developer elit.</p>
          <button class="btn btn-primary text-lg px-8 py-4" onclick="window.navigate('/login')">
            Daftar & Mulai Belajar
          </button>
        </section>

        <!-- Footer -->
        <footer class="text-center py-8 border-t border-border">
          <p class="text-secondary">&copy; 2025 FutureDev. Dibangun dengan ☕ dan AI. All rights reserved.</p>
        </footer>
      </div>
    `;
  }

  renderPricingPackages() {
    const packages = [
      {
        level: 'Fundamental',
        icon: '🌱',
        price: '1.5jt - 2.5jt',
        description: 'Untuk pemula yang ingin membangun fondasi web development yang kokoh.',
        features: [
          'Dasar HTML, CSS, JavaScript',
          'Pengenalan React & Vue',
          'Prompting AI untuk Belajar',
          '1 Proyek Portofolio Sederhana'
        ],
        popular: false
      },
      {
        level: 'Intermediate',
        icon: '🚀',
        price: '3jt - 5jt',
        description: 'Untuk Anda yang ingin siap kerja dan menguasai teknologi modern.',
        features: [
          'Semua dari Fundamental',
          'Deep Dive React & Vue',
          'Styling dengan Tailwind & UI Library',
          'Integrasi AI dalam Development',
          '2 Proyek Portofolio Kompleks'
        ],
        popular: true
      },
      {
        level: 'Advance',
        icon: '🏆',
        price: '6jt - 10jt',
        description: 'Untuk menjadi top 1% developer dengan keahlian arsitektur & mobile.',
        features: [
          'Semua dari Intermediate',
          'React Native untuk Mobile Dev',
          'State Management & Optimasi',
          'Arsitektur Skala Besar',
          'Proyek Akhir Level Enterprise'
        ],
        popular: false
      }
    ];

    return `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${packages.map(pkg => `
          <div class="pricing-card card ${pkg.popular ? 'popular' : ''}">
            ${pkg.popular ? '<div class="popular-badge">Paling Populer</div>' : ''}
            <div class="text-center mb-6">
              <span class="text-4xl block mb-3">${pkg.icon}</span>
              <h3 class="text-2xl font-bold">${pkg.level}</h3>
              <p class="text-secondary">${pkg.description}</p>
            </div>
            <div class="mb-6">
              <p class="text-4xl font-bold text-center text-primary mb-2">
                <span class="text-lg text-secondary align-top">Rp</span> ${pkg.price}
              </p>
            </div>
            <ul class="space-y-3 mb-8">
              ${pkg.features.map(feature => `
                <li class="flex items-center gap-3">
                  <span class="text-primary">✓</span>
                  <span class="text-secondary">${feature}</span>
                </li>
              `).join('')}
            </ul>
            <button class="btn ${pkg.popular ? 'btn-primary' : 'btn-secondary'} w-full" onclick="window.navigate('/login')">
              Pilih Paket Ini
            </button>
          </div>
        `).join('')}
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
