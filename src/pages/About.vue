<template>
  <!-- Kita gunakan h-[400px] agar pas di dalam kotak putih SectionLayout -->
  <section class="relative w-full h-screen flex items-center justify-center overflow-hidden">
    
    <!-- 1. Background Image (src kosong, ditutup overlay warna jika gambar belum ada) -->
    <img 
      :src="imgBackground" 
      alt="" 
      class="absolute inset-0 w-full h-full object-cover z-0 bg-slate-800"
    />

    <!-- 2. Overlay Biru GSM (#10184c) -->
    <div class="absolute inset-0 bg-[#10184c] opacity-70 z-10"></div>

    <!-- 3. Konten Utama (Gunakan Flex Row agar Logo di kiri, Teks di kanan) -->
    <div class="relative z-20 w-full px-6 md:px-12 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">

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
          Departments
        </h1>
        <p class="text-[#f6f7a9] font-amarante mt-3 tracking-[0.3em] text-base md:text-lg lg:text-xl opacity-90 uppercase">
          at TPKH ITS
        </p>
      </div>
    </div>
  </section>
<!-- SECTION DEPARTEMEN -->
  <section class="mt-8 py-10  rounded-2xl overflow-hidden">
    <div class="px-6 md:px-10">
      
      <!-- Header: Judul & Navigasi -->
      <div class="flex justify-between items-center mb-10 mt-10">
        <h2 class="font-amarante text-[#f6f7a9] text-center text-2xl md:text-4xl tracking-widest uppercase select-none">
          Our Departments
        </h2>
        
        <!-- Navigation Arrows (Aksen Ungu Muda #a782ec) -->
        <div class="flex gap-3">
          <button @click="scroll('left')" class="p-2 border border-[#a782ec] text-[#a782ec] rounded-full hover:bg-[#a782ec] hover:text-[#10184c] transition-all duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button @click="scroll('right')" class="p-2 border border-[#a782ec] text-[#a782ec] rounded-full hover:bg-[#a782ec] hover:text-[#10184c] transition-all duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Slider Container -->
      <div 
        ref="deptSlider"
        class="flex overflow-x-auto gap-6 pb-10 no-scrollbar snap-x snap-mandatory scroll-smooth"
      >
        <!-- Card Departemen -->
        <div 
          v-for="(dept, index) in departments" 
          :key="index"
          @click="openModal(dept)"
          class="min-w-[280px] md:min-w-[320px] bg-[#710096] rounded-xl overflow-hidden snap-start cursor-pointer group hover:ring-2 hover:ring-[#5ec5d4] transition-all duration-300 shadow-lg"
        >
          <!-- Container Gambar (Layer Gradasi Dihapus) -->
          <div class="h-[380px] relative overflow-hidden bg-slate-800">
            <img 
              :src="dept.image" 
              alt="" 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>

          <!-- Label Departemen & Tombol (Kuning GSM #f6f7a9) -->
          <div class="p-6 flex justify-between items-center bg-[#710096]">
            <h3 class="font-amarante text-[#f6f7a9] text-lg md:text-xl leading-tight w-3/4 tracking-wider uppercase">
              {{ dept.name }}
            </h3>
            <div class="w-12 h-12 bg-[#f6f7a9] rounded-full flex items-center justify-center text-[#10184c] shadow-md group-hover:bg-[#5ec5d4] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MODAL DETAIL -->
    <Transition name="fade">
      <div v-if="selectedDept" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#10184c]/90 backdrop-blur-md">
        <div class="bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl animate-pop">
          
          <!-- Modal Header (Biru GSM #10184c) -->
          <div class="bg-[#10184c] p-6 flex items-center gap-5 border-b-4 border-[#710096]">
            <button @click="selectedDept = null" class="w-10 h-10 bg-[#f6f7a9] rounded-full flex items-center justify-center text-[#10184c] hover:rotate-90 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <span class="font-amarante text-[#f6f7a9] text-xl md:text-2xl uppercase tracking-[0.2em]">{{ selectedDept.name }}</span>
          </div>

          <!-- Modal Body -->
          <div class="p-8 md:p-16 text-[#10184c]">
            <h4 
              class="font-amarante text-5xl md:text-7xl mb-8 leading-none"
              style="background: linear-gradient(180deg, #10184c 0%, #710096 100%); -webkit-background-clip: text; background-clip: text; color: transparent;"
            >
              What we do
            </h4>
            <p class="text-gray-700 text-lg md:text-2xl leading-relaxed font-light italic">
              "{{ selectedDept.desc }}"
            </p>
            
            <!-- Dekorasi Garis GSM -->
            <div class="mt-10 flex gap-2">
              <div class="w-16 h-2 bg-[#5ec5d4] rounded-full"></div>
              <div class="w-8 h-2 bg-[#a782ec] rounded-full"></div>
              <div class="w-4 h-2 bg-[#f6f7a9] rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </section>
<!-- SECTION AGENDA AND PROKER (Glassmorphism Style) -->
  <section class="mt-16 py-10 bg-transparent relative overflow-hidden">
    <!-- Dekorasi Cahaya di belakang list (Glow Effect seperti contohmu) -->
    <div class="absolute top-1/2 left-0 w-64 h-64 bg-[#a782ec] opacity-10 rounded-full blur-[100px] -z-10"></div>
    <div class="absolute bottom-0 right-0 w-64 h-64 bg-[#5ec5d4] opacity-10 rounded-full blur-[100px] -z-10"></div>

    <div class="max-w-7xl mx-auto px-6">
      
      <!-- Judul Section dengan Gradasi GSM -->
      <div class="mb-12">
        <h2
          class="font-amarante text-4xl md:text-5xl tracking-[0.2em] uppercase select-none mb-2"
          style="
            background: linear-gradient(180deg, #5ec5d4 0%, #f6f7a9 100%);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
          "
        >
          Agenda and Proker
        </h2>
        <div class="w-24 h-1 bg-gradient-to-r from-[#5ec5d4] to-[#f6f7a9] rounded-full"></div>
      </div>

      <!-- Scrollable Container -->
      <div class="relative group">
        <div 
          class="max-h-[600px] overflow-y-auto pr-4 proker-glass-scroll"
        >
          <div class="flex flex-col gap-5">
            <!-- Loop Daftar Proker (Style Glassmorphism) -->
            <div 
              v-for="(proker, index) in listAgendaProker" 
              :key="index"
              class="relative group/card p-6 border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl flex justify-between items-center transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 shadow-lg"
            >
              <!-- Info Proker -->
              <div class="flex items-center gap-4">
                <!-- Bullet Point GSM -->
                <div class="w-2 h-2 rounded-full bg-[#5ec5d4] group-hover/card:bg-[#f6f7a9] transition-colors shadow-[0_0_10px_#5ec5d4]"></div>
                <span class="font-amarante text-gray-200 text-lg md:text-xl tracking-wider group-hover/card:text-[#f6f7a9] transition-colors">
                  {{ proker }}
                </span>
              </div>

              <!-- Tombol Circle GSM Kuning (#f6f7a9) -->
              <div class="w-11 h-11 bg-[#f6f7a9] rounded-full flex items-center justify-center text-[#10184c] shadow-[0_0_15px_rgba(246,247,169,0.3)] group-hover/card:scale-110 group-hover/card:rotate-45 transition-all duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Scroll Indicator -->
        <div class="mt-8 flex items-center justify-end gap-3 opacity-60 group-hover:opacity-100 transition-opacity">
          <span class="text-[#f6f7a9] font-amarante text-[10px] uppercase tracking-[0.4em]">
            Scroll for more
          </span>
          <div class="w-16 h-[1px] bg-gradient-to-r from-[#f6f7a9] to-transparent"></div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import imgBackground from "../assets/department.webp"
import bpi from "../assets/bpi.jpg"
import medfo from "../assets/medfo.png"
import hublu from "../assets/hublu.png"
import kewirausahaan from "../assets/kwu.png"
import psdm from "../assets/psdm.png"
import smb from "../assets/smb.png"
import internal from "../assets/internal.png"

import { ref } from 'vue';

const deptSlider = ref(null);
const selectedDept = ref(null);

const departments = ref([
  { name: "Badan Pengurus Inti", image: bpi, desc: "Badan Pengurus Inti (BPI) merupakan jantung organisasi yang mengatur arah kebijakan, koordinasi seluruh departemen, dan administrasi utama TPKH ITS." },
  { name: "Media & Informasi", image: medfo, desc: "Departemen yang berfokus pada publikasi, dokumentasi, dan pengelolaan citra TPKH ITS melalui berbagai platform media digital." },
  { name: "Hubungan Luar", image: hublu, desc: "Menghubungkan TPKH ITS dengan pihak eksternal, baik alumni, organisasi lain, maupun instansi guna menjalin kerjasama yang berkelanjutan." },
  { name: "Kewirausahaan", image: kewirausahaan, desc: "Mengembangkan jiwa kemandirian finansial dan kreativitas bisnis bagi seluruh anggota TPKH ITS melalui program ekonomi kreatif." },
  { name: "PSDM", image: psdm, desc: "Pengembangan Sumber Daya Mahasiswa bertanggung jawab penuh atas kaderisasi, pengembangan skill, dan kesejahteraan internal anggota." },
  { name: "Seni Minat Bakat", image: smb, desc: "Wadah bagi anggota TPKH ITS untuk mengeksplorasi dan melestarikan seni budaya Hindu serta mengembangkan bakat non-akademik lainnya." },
  { name: "Internal", image: internal, desc: "Bertugas mempererat rasa kekeluargaan, menjaga keharmonisan antar anggota, dan memastikan lingkungan organisasi tetap inklusif." }
]);

const scroll = (direction) => {
  const container = deptSlider.value;
  const scrollAmount = 350;
  if (direction === 'left') {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  } else {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }
};

const openModal = (dept) => {
  selectedDept.value = dept;
};

const listAgendaProker = ref([
  "Welcome Party Mahasiswa Baru",
  "TPKH Fun Games",
  "Titik Temu",
  "TPKH Desainin!",
  "TPKH Videoin!",
  "TPKH Webman",
  "TPKH Sosmed",
  "KWU Open Stand",
  "TPKH Sayang Bumi",
  "Medical Day",
  "TPKH Berbagi",
  "SEHARI (Semeton Harus Ingat)",
  "TPKH Ngayah"
]);
</script>

<style scoped>
/* Hilangkan scrollbar tapi tetap bisa scroll */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Animasi Fade */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

@keyframes pop {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
.animate-pop {
  animation: pop 0.3s ease-out;
}


.custom-proker-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-proker-scrollbar::-webkit-scrollbar-track {
  background: #10184c;
  border-radius: 10px;
}

.custom-proker-scrollbar::-webkit-scrollbar-thumb {
  background: #f6f7a9; /* Warna Kuning GSM untuk Scrollbar */
  border-radius: 10px;
  border: 2px solid #10184c;
}

.custom-proker-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #5ec5d4; /* Warna Cyan GSM saat hover scrollbar */
}

/* Fallback untuk Firefox */
.custom-proker-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: #f6f7a9 #10184c;
}
</style>