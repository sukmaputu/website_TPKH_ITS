<template>
  <nav class="fixed top-0 w-full bg-dark z-50">
    <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

      <!-- LEFT : LOGO -->
      <h1
        class="font-amarante text-2xl md:text-3xl tracking-widest uppercase select-none"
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
        TPKH ITS
      </h1>

      <!-- RIGHT : DESKTOP MENU -->
      <div class="hidden md:flex gap-8 text-sm font-medium text-white">
        <RouterLink to="/" class="nav-link hover:text-primary transition">
          Home
        </RouterLink>
        <RouterLink to="/department" class="nav-link hover:text-primary transition">
          Department
        </RouterLink>
        <RouterLink to="/faq" class="nav-link hover:text-primary transition">
          FAQ
        </RouterLink>
      </div>

      <!-- HAMBURGER (MOBILE) -->
      <button
        class="md:hidden flex flex-col gap-1.5"
        @click="isOpen = true"
        aria-label="Open menu"
      >
        <span class="w-6 h-0.5 bg-white"></span>
        <span class="w-6 h-0.5 bg-white"></span>
        <span class="w-6 h-0.5 bg-white"></span>
      </button>
    </div>

    <!-- OVERLAY -->
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 z-40"
      @click="isOpen = false"
    ></div>

    <!-- SIDEBAR LEFT -->
    <aside
      class="fixed top-0 left-0 h-full w-64 bg-dark z-50 transform transition-transform duration-300"
      :class="isOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <div class="p-6 flex flex-col gap-6 text-white">
        <button
          class="self-end text-xl"
          @click="isOpen = false"
          aria-label="Close menu"
        >
          ✕
        </button>

        <RouterLink @click="isOpen = false" to="/" class="nav-link hover:text-primary transition">Home</RouterLink>
        <RouterLink @click="isOpen = false" to="/department" class="nav-link hover:text-primary transition">Department</RouterLink>
        <RouterLink @click="isOpen = false" to="/faq" class="nav-link hover:text-primary transition">FAQ</RouterLink>
      </div>
    </aside>
  </nav>
</template>

<script setup>
import { ref } from "vue";

const isOpen = ref(false);
</script>

<style>
  .nav-link {
    position: relative;
    padding-bottom: 4px;
  }

  .nav-link::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 2px;
    background-color: #5ec5d4; 
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.3s ease;
  }

  .nav-link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }
</style>

