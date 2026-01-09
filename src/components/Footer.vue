<template>
  <footer class="relative bg-[#10184c] text-white pt-16 pb-8 px-6 md:px-16 overflow-hidden">
    
    <!-- Gambar Watermark di Latar Belakang (Sisi Kanan) -->
    <img 
      :src="watermarkImg" 
      alt="Watermark Dekorasi" 
      class="absolute right-0 bottom-0 h-full w-auto object-contain opacity-20 pointer-events-none select-none z-0"
    />

    <div class="relative z-10 max-w-7xl mx-auto">
      <!-- Judul Utama -->
      <h2 class="font-amarante text-[#f6f7a9] text-3xl md:text-4xl mb-10 tracking-wide">
        Addtional Information
      </h2>

      <!-- Informasi Alamat & CP (Sisi Kiri) -->
      <div class="space-y-8 mb-20">
        <!-- Alamat -->
        <div class="max-w-xl">
          <div class="flex items-center gap-3 mb-2">
            <!-- Garis vertikal kuning GSM -->
            <div class="w-1 h-6 bg-[#f6f7a9]"></div>
            <h3 class="font-bold text-xl tracking-tight">Alamat Sekretariat:</h3>
          </div>
          <p class="text-gray-200 text-lg ml-4">
            Ruang 314 SCC Lantai 3, Institut Teknologi Sepuluh Nopember Surabaya
          </p>
        </div>

        <!-- Contact Person -->
        <div class="max-w-xl">
          <div class="flex items-center gap-3 mb-2">
            <div class="w-1 h-6 bg-[#f6f7a9]"></div>
            <h3 class="font-bold text-xl tracking-tight">Contact Person:</h3>
          </div>
          <p class="text-gray-200 text-lg ml-4">
            Pavita: +62 812-3724-5916
          </p>
        </div>
      </div>

      <!-- Baris Bawah: Sosmed & Copyright -->
      <div class="flex flex-col md:flex-row justify-between items-end gap-6">
        
        <!-- Ikon Sosial Media (FontAwesome) -->
        <div class="flex items-center gap-8 text-4xl">
          <a href="#" class="hover:text-[#5ec5d4] transition-colors">
            <i class="fa-brands fa-tiktok"></i>
          </a>
          <a href="#" class="hover:text-[#a782ec] transition-colors">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <!-- Untuk Ikon Line, karena FA butuh pro, kita pakai balon chat atau icon line jika tersedia -->
          <a href="#" class="hover:text-[#f6f7a9] transition-colors">
            <i class="fa-brands fa-line"></i>
          </a>
        </div>

        <!-- Copyright -->
        <p class="text-sm font-medium tracking-wide">
          © 2026 Tim Pembina Kerohanian Hindu ITS
        </p>

      </div>
    </div>
  </footer>
</template>

<script setup>
import watermarkImg from "../assets/watermark.webp";
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Amarante&display=swap');

.font-amarante {
  font-family: 'Amarante', serif;
}
</style>