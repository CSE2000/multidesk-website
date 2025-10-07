<template>
  <div>
    <Navbar />
    <!-- Add padding to push content below navbar -->
    <div class="pt-16">
      <RouterView />
      <FaqSection />
      <GreenCard v-if="$route.name === 'pricing'" />
      <Footer />
    </div>

    <!-- Fixed Bottom Button on Mobile -->
    <div class="fixed bottom-0 left-0 w-full block md:hidden z-50">
      <GetFreeDemoButton />
    </div>
  </div>
</template>

<script setup>
import Navbar from "@/components/Navbar.vue";
import FaqSection from "@/section/Home/FaqSection.vue";
import Footer from "@/components/Footer.vue";
import GreenCard from "@/components/GreenCard.vue";
import GetFreeDemoButton from "@/components/GetFreeDemoButton.vue";
</script>
