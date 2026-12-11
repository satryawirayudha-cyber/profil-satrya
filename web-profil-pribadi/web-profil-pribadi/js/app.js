// Logika Interaktif Web Profil Pribadi
document.addEventListener('DOMContentLoaded', () => {
  // Inisialisasi Ikon Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 1. Logika Pergantian Halaman (Tab Switching)
  const navLinks = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.page-view');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');

  function navigateTo(targetPageId) {
    // Validasi target ID
    const targetElement = document.getElementById(targetPageId);
    if (!targetElement) return;

    // Sembunyikan semua halaman
    pages.forEach(page => {
      page.classList.remove('active');
    });

    // Tampilkan halaman aktif
    targetElement.classList.add('active');

    // Update status tombol navigasi
    navLinks.forEach(link => {
      const pageAttr = link.getAttribute('data-page');
      if (pageAttr === targetPageId) {
        link.classList.add('text-blue-600', 'bg-blue-50', 'font-semibold');
        link.classList.remove('text-slate-600');
      } else {
        link.classList.remove('text-blue-600', 'bg-blue-50', 'font-semibold');
        link.classList.add('text-slate-600');
      }
    });

    // Update URL Hash tanpa scrolling mendadak
    if (history.pushState) {
      history.pushState(null, null, `#${targetPageId}`);
    } else {
      location.hash = `#${targetPageId}`;
    }

    // Scroll ke atas halaman dengan halus
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Tutup mobile menu jika terbuka
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
    }

    // Refresh ikon
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Event listener untuk tombol navigasi
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = link.getAttribute('data-page');
      navigateTo(pageId);
    });
  });

  // Tombol aksi antar-halaman (misal: "Jelajahi Profil", "Kirim Pesan")
  const actionButtons = document.querySelectorAll('[data-navigate]');
  actionButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = btn.getAttribute('data-navigate');
      navigateTo(pageId);
    });
  });

  // Cek Hash URL saat awal dibuka (Deep linking untuk Vercel)
  const initialHash = window.location.hash.replace('#', '');
  if (initialHash && document.getElementById(initialHash)) {
    navigateTo(initialHash);
  } else {
    navigateTo('home-page');
  }

  // Hamburger Menu Mobile
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // 2. Salam Waktu Dinamis (Semi Formal)
  const greetingElement = document.getElementById('dynamic-greeting');
  if (greetingElement) {
    const hour = new Date().getHours();
    let salam = 'Halo, Selamat Datang';
    if (hour >= 4 && hour < 11) {
      salam = 'Selamat Pagi';
    } else if (hour >= 11 && hour < 15) {
      salam = 'Selamat Siang';
    } else if (hour >= 15 && hour < 18) {
      salam = 'Selamat Sore';
    } else {
      salam = 'Selamat Malam';
    }
    greetingElement.textContent = salam;
  }

  // 3. Simulasi Formulir Kontak & Buku Tamu (Penyimpanan Lokal Sederhana)
  const contactForm = document.getElementById('contact-form');
  const messageList = document.getElementById('message-list');
  const toast = document.getElementById('toast-notification');
  const toastMessage = document.getElementById('toast-message');

  function showToast(pesan) {
    if (!toast) return;
    toastMessage.textContent = pesan;
    toast.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
    }, 4000);
  }

  // Muat pesan tersimpan dari localStorage
  function loadSavedMessages() {
    if (!messageList) return;
    const saved = localStorage.getItem('guestbook_messages');
    let messages = [];

    if (saved) {
      try {
        messages = JSON.parse(saved);
      } catch (e) {
        messages = [];
      }
    }

    // Default sample messages jika masih kosong
    if (messages.length === 0) {
      messages = [
        {
          nama: 'Rekan Kreatif',
          kategori: 'Apresiasi',
          pesan: 'Halo Satria, website profilnya sangat rapi! Nuansa birunya tenang dan enak dibaca.',
          tanggal: 'Baru saja'
        }
      ];
    }

    messageList.innerHTML = messages.map(msg => `
      <div class="p-4 rounded-2xl bg-white/70 border border-sky-100 shadow-sm transition hover:shadow-md">
        <div class="flex items-center justify-between mb-2">
          <span class="font-medium text-slate-800 text-sm flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-blue-500"></span>
            ${escapeHtml(msg.nama)}
          </span>
          <span class="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 font-medium border border-blue-100">
            ${escapeHtml(msg.kategori || 'Pesan')}
          </span>
        </div>
        <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(msg.pesan)}</p>
        <span class="text-[11px] text-slate-400 mt-2 block">${escapeHtml(msg.tanggal)}</span>
      </div>
    `).join('');
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('input-nama').value.trim();
      const kategori = document.getElementById('input-kategori').value;
      const pesan = document.getElementById('input-pesan').value.trim();

      if (!nama || !pesan) {
        showToast('Mohon lengkapi nama dan pesan Anda terlebih dahulu.');
        return;
      }

      // Ambil riwayat lama
      const saved = localStorage.getItem('guestbook_messages');
      let messages = [];
      if (saved) {
        try { messages = JSON.parse(saved); } catch(e) { messages = []; }
      }

      // Buat entri baru
      const now = new Date();
      const tanggalFormat = now.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });

      const newMsg = {
        nama: nama,
        kategori: kategori,
        pesan: pesan,
        tanggal: tanggalFormat
      };

      messages.unshift(newMsg);
      // Batasi 8 pesan terakhir
      if (messages.length > 8) messages.pop();

      localStorage.setItem('guestbook_messages', JSON.stringify(messages));
      loadSavedMessages();
      contactForm.reset();

      showToast('Terima kasih! Pesan hangat Anda telah berhasil dikirim.');
    });
  }

  loadSavedMessages();

  // Tombol bagikan tautan profil
  const shareBtn = document.getElementById('share-profile-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(window.location.href).then(() => {
        showToast('Tautan profil Satria Wira Yudha berhasil disalin ke papan klip!');
      }).catch(() => {
        showToast('Tautan profil Satria Wira Yudha siap dibagikan.');
      });
    });
  }
});
