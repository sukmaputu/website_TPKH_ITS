<template>
  <div class="relative min-h-screen flex flex-col">
    <div
      class="fixed inset-0 -z-10 bg-center bg-cover bg-no-repeat"
      :style="{
        backgroundImage: `url(${bgImage})`,
        backgroundAttachment: 'fixed'
      }"
    ></div>

    <Navbar />

    <main class="flex-1">
      <router-view />
    </main>
    <Footer class="mt-auto" />
  </div>
</template>

<script setup>
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import bgImage from "../assets/frame.webp";
</script>
