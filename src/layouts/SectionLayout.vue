<template>
  <div class="min-h-screen flex flex-col bg-soft text-dark">
    <Navbar />

    <main class="flex-1 max-w-6xl mx-auto px-6 py-24">
      <section class="bg-white rounded-2xl shadow-xl p-8">
        <router-view />
      </section>
    </main>

    <Footer class="mt-auto" />
  </div>
</template>

<script setup>
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
</script>
