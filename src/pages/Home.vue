<template>
  <section class="relative w-full h-screen flex items-center justify-center overflow-hidden">
    <!-- 1. Background Image (Gunakan :src untuk binding variable) -->
    <img 
      :src="imgBackground" 
      alt="Background Jumbotron" 
      class="absolute inset-0 w-full h-full object-cover z-0"
    />

    <!-- 2. Overlay Biru Transparan -->
    <div class="absolute inset-0 bg-[#10184c] opacity-60 z-10"></div>

    <!-- 3. Konten Utama -->
    <div class="relative z-20 container mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
      
      <!-- Bagian Kiri: Logo (Gunakan :src) -->
      <div class="flex-shrink-0">
        <img 
          :src="imgLogo" 
          alt="Logo Asraya Grivika" 
          class="w-48 md:w-80 h-auto drop-shadow-2xl"
        />
      </div>

      <!-- Bagian Kanan: Tulisan -->
      <div class="text-center md:text-left">
        <h1
          class="font-amarante text-5xl md:text-7xl lg:text-8xl tracking-widest uppercase select-none drop-shadow-md"
          style="
            background: linear-gradient(
              180deg,
              #cdebd6 0%,
              #e6f2a2 100%
            );
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
          "
        >
          Asraya Grivika
        </h1>
        <p class="text-[#f6f7a9] font-amarante mt-2 tracking-[0.2em] text-lg md:text-xl opacity-90">
          Non-Profit Student Organization based in ITS
        </p>
      </div>
    </div>
  </section>
  <!-- Jumbotron -->
  
  <!-- TPKH ITS -->
   <section class="py-20 px-6 overflow-hidden">
    <div class="max-w-7xl mx-auto">
      
      <!-- Judul Section (Style Sama dengan Asraya Grivika) -->
      <div class="text-center mb-20">
        <h2
          class="font-amarante text-4xl md:text-5xl tracking-widest uppercase select-none mb-4"
          style="
            background: linear-gradient(180deg, #cdebd6 0%, #e6f2a2 100%);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
          "
        >
          Tentang Kami
        </h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <!-- KOLOM KIRI: VISUAL KREATIF -->          
      <div class="relative flex justify-center">
        <!-- Dekorasi Cahaya (Glow Effect) -->
        <div class="absolute -top-10 -left-10 w-40 h-40 bg-[#a782ec] opacity-20 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-10 -right-10 w-40 h-40 bg-[#5ec5d4] opacity-20 rounded-full blur-3xl"></div>
        
        <!-- Bingkai Foto -->
        <div class="relative z-10 p-4 shadow-2xl">
          <!-- HAPUS rounded-2xl di sini -->
          <div class="relative text-center overflow-hidden"> 
              <!-- Angka Tahun Background -->
              <span class="font-amarante text-white text-8xl md:text-9xl opacity-5 absolute inset-0 flex items-center justify-center select-none">
                1982
              </span>
              
              <!-- Pastikan TIDAK ADA class rounded-xxx di sini -->
              <img 
                :src="imgTentang" 
                alt="TPKH ITS Member" 
                class="w-full h-[400px] object-cover relative z-10 shadow-inner"
              />
          </div>

          <!-- Badge Sejarah (Tetap biarkan rounded agar estetik sebagai elemen terpisah) -->
          <div class="absolute -bottom-6 -left-6 bg-[#710096] border border-[#a782ec]/30 text-[#f6f7a9] p-5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-20">
              <p class="font-amarante text-2xl">Established</p>
              <p class="text-[10px] opacity-80 uppercase tracking-[0.2em]">Sejak 1982-1983</p>
          </div>
        </div>
      </div>

  

        <!-- KOLOM KANAN: DESKRIPSI -->
        <div class="space-y-8">
          <div class="space-y-4">
            <h3 
            class="font-amarante text-xl md:text-2xl tracking-widest uppercase select-none mb-4"
          style="
            background: linear-gradient(180deg, #cdebd6 0%, #e6f2a2 100%);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
          "
            >
              Siapa Kami?
            </h3>
            <p class="text-gray-200 leading-relaxed text-lg">
              Didirikan oleh mahasiswa-mahasiswa Hindu ITS terdahulu, 
              <span class="font-bold text-[#f6f7a9]">Tim Pembina Kerohanian Hindu ITS (TPKH-ITS)</span> 
              merupakan wadah keagamaan yang menaungi mahasiswa serta dosen Hindu dengan landasan 
              Keluarga & Profesionalisme.
            </p>
          </div>

          <!-- Kartu Nilai (Asas) - Transparan & Border Light -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-5 border border-white/10 bg-white/5 rounded-2xl hover:bg-white/10 transition duration-300">
              <h4 class="font-bold text-[#5ec5d4] mb-1">Kekeluargaan</h4>
              <p class="text-sm text-gray-300">Membangun ikatan erat layaknya keluarga di tanah rantau.</p>
            </div>
            <div class="p-5 border border-white/10 bg-white/5 rounded-2xl hover:bg-white/10 transition duration-300">
              <h4 class="font-bold text-[#a782ec] mb-1">Profesionalisme</h4>
              <p class="text-sm text-gray-300">Integritas dan disiplin tinggi dalam setiap program kerja.</p>
            </div>
          </div>

          <!-- Struktur Kepemimpinan - Highlight dengan warna GSM Kuning Lembut -->
          <div class="bg-[#f6f7a9]/10 p-6 rounded-2xl space-y-4 border border-[#f6f7a9]/20 backdrop-blur-md">
            <p class="text-gray-200">
              Dipimpin oleh <span class="text-[#f6f7a9] font-semibold">Ketua Umum</span> sebagai pembina, dan 
              <span class="text-[#f6f7a9] font-semibold">Ketua Harian</span> yang berfokus pada inovasi program serta pengembangan civitas akademika Hindu ITS.
            </p>
            <button class="group px-8 py-3 bg-[#5ec5d4] text-[#10184c] rounded-full font-bold uppercase text-xs tracking-widest hover:bg-[#f6f7a9] transition-all flex items-center gap-2">
              Lihat Program Kerja
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transform group-hover:translate-x-1 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </div>
  </section>
  <!-- TPKH ITS -->

  <!-- Visi & Misi -->
   <section class="py-24 px-6 bg-white">
    <div class="max-w-6xl mx-auto">
      
      <!-- ================= STRUKTUR VISI ================= -->
      <div class="mb-24 text-center">
        <!-- Label Judul Visi -->
        <div class="inline-block px-5 py-1.5 mb-6 border border-[#710096]/20 rounded-full bg-[#710096]/5 shadow-sm">
            <span class="font-amarante text-[#710096] text-xl md:text-2xl tracking-[0.3em] uppercase">Visi Kami</span>
        </div>
        
        <div class="relative group px-4">

          <h3 class="font-amarante text-3xl md:text-5xl text-[#10184c] leading-tight max-w-4xl mx-auto">
            "Menjadi organisasi yang mampu melaksanakan 
            <span class="text-[#710096] relative inline-block">
               Dharma Agama
               <span class="absolute bottom-1 left-0 w-full h-2 bg-[#f6f7a9] -z-10"></span>
            </span> 
            dan 
            <span class="text-[#5ec5d4] relative inline-block">
               Dharma Negara
               <span class="absolute bottom-1 left-0 w-full h-2 bg-[#f6f7a9] -z-10"></span>
            </span>"
          </h3>
        </div>
      </div>

      <!-- ================= STRUKTUR MISI ================= -->
      <div class="mt-20">
        <!-- Label Judul Misi -->
        <div class="text-center mb-10">
            <div class="inline-block px-5 py-1.5 mb-2 border border-[#5ec5d4]/20 rounded-full bg-[#5ec5d4]/5 shadow-sm">
                <span class="font-amarante text-[#10184c] text-xl md:text-2xl tracking-[0.3em] uppercase">Misi Kami</span>
            </div>
        </div>

        <!-- Grid Kartu Misi (Menggunakan Design Card Favorit Sebelumnya) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <!-- Misi 1 -->
          <div class="group p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div class="w-14 h-14 bg-[#f6f7a9] rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
              <span class="font-amarante text-2xl text-[#710096]">01</span>
            </div>
            <h4 class="font-bold text-[#10184c] text-xl mb-3">Pengembangan Potensi</h4>
            <p class="text-gray-600 leading-relaxed text-sm">
              Menggali dan mengembangkan potensi warga Hindu TPKH-ITS guna mencetak generasi yang unggul dan kompeten.
            </p>
          </div>

          <!-- Misi 2 -->
          <div class="group p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div class="w-14 h-14 bg-[#5ec5d4]/20 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
              <span class="font-amarante text-2xl text-[#5ec5d4]">02</span>
            </div>
            <h4 class="font-bold text-[#10184c] text-xl mb-3">Peran Aktif Partisipatif</h4>
            <p class="text-gray-600 leading-relaxed text-sm">
              Menumbuhkembangkan peran aktif partisipatif warga Hindu dalam kehidupan berorganisasi maupun bermasyarakat secara harmonis.
            </p>
          </div>

          <!-- Misi 3 -->
          <div class="group p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div class="w-14 h-14 bg-[#a782ec]/20 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
              <span class="font-amarante text-2xl text-[#a782ec]">03</span>
            </div>
            <h4 class="font-bold text-[#10184c] text-xl mb-3">Aplikasi Ajaran Hindu</h4>
            <p class="text-gray-600 leading-relaxed text-sm">
              Melatih dan mengaplikasikan ajaran-ajaran suci Hindu di dalam sendi-sendi kehidupan bermasyarakat sehari-hari.
            </p>
          </div>

          <!-- Misi 4 -->
          <div class="group p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div class="w-14 h-14 bg-[#710096]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
              <span class="font-amarante text-2xl text-[#710096]">04</span>
            </div>
            <h4 class="font-bold text-[#10184c] text-xl mb-3">Kolaborasi & Pengabdian</h4>
            <p class="text-gray-600 leading-relaxed text-sm">
              Melakukan kegiatan dan kerjasama intern maupun ekstern kampus yang bersifat kemahasiswaan serta pengabdian tulus kepada masyarakat.
            </p>
          </div>

        </div>
      </div>

    </div>
  </section>
  <!-- Visi & Misi -->

  <!-- Management -->
  <section ref="statsSection" class="py-24 px-6 text-white overflow-hidden mb-10">
    <div class="max-w-7xl mx-auto">
      
      <!-- Judul Section -->
      <h2 
        class="font-amarante text-4xl text-center md:text-5xl tracking-widest uppercase select-none mb-8"
          style="
            background: linear-gradient(180deg, #cdebd6 0%, #e6f2a2 100%);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
          "
      >
        Management
      </h2>

      <!-- Statistik Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0 items-center">
        
        <!-- Item 1: Departments -->
        <div class="flex flex-col items-center justify-center text-center md:border-r border-white/50 py-8">
          <div class="font-amarante text-[#f6f7a9] text-7xl md:text-8xl mb-4">
            {{ countDepartments }}
          </div>
          <p class="text-gray-400 uppercase tracking-[0.2em] text-sm md:text-base">
            Departments
          </p>
        </div>

        <!-- Item 2: Proker -->
        <div class="flex flex-col items-center justify-center text-center md:border-r border-white/50 py-8">
          <div class="font-amarante text-[#f6f7a9] text-7xl md:text-8xl mb-4">
            {{ countProker }}+
          </div>
          <p class="text-gray-400 uppercase tracking-[0.2em] text-sm md:text-base max-w-[200px]">
            Exciting Agenda <br> and Proker
          </p>
        </div>

        <!-- Item 3: Volunteers -->
        <div class="flex flex-col items-center justify-center text-center py-8">
          <div class="font-amarante text-[#f6f7a9] text-7xl md:text-8xl mb-4">
            {{ countVolunteers }}+
          </div>
          <p class="text-gray-400 uppercase tracking-[0.2em] text-sm md:text-base">
            Amazing Volunteers
          </p>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import imgBackground from "../assets/bali.jpg" 
import imgLogo from "../assets/logo.png" 
import imgTentang from "../assets/tentang.jpg" 

import { ref, onMounted } from 'vue';

// State untuk angka
const countDepartments = ref(0);
const countProker = ref(0);
const countVolunteers = ref(0);
const statsSection = ref(null);

// Fungsi Animasi Angka
const animateValue = (refVar, target, duration) => {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    refVar.value = Math.floor(progress * target);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
};

onMounted(() => {
  // Intersection Observer agar animasi jalan saat user scroll ke section ini
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateValue(countDepartments, 7, 1500); // 7 Dept dalam 1.5 detik
      animateValue(countProker, 40, 2000);     // 40+ Proker dalam 2 detik
      animateValue(countVolunteers, 90, 2500); // 90+ Volunteers dalam 2.5 detik
      observer.disconnect(); // Jalankan sekali saja
    }
  }, { threshold: 0.3 });

  if (statsSection.value) {
    observer.observe(statsSection.value);
  }
});
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Amarante&display=swap');

.font-amarante {
  font-family: 'Amarante', serif;
}
</style>