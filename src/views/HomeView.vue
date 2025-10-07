<!-- src/views/HomeView.vue -->
<template>
  <main>
    <Herosection />
    <StepSection />
    <PlatformSection id="feature" />
    <ZerodhaSection />
    <!-- <ZerodhaCards/> -->
    <SupportSection />
    <!-- Only visible on mobile, fixed at bottom -->
    <div class="fixed bottom-0 left-0 w-full block md:hidden z-50">
      <GetFreeDemoButton />
    </div>
  </main>
</template>

<script setup>
import Herosection from "@/section/Home/HeroSection.vue";
import StepSection from "@/section/Home/StepSection.vue";
import PlatformSection from "@/section/Home/PlatformSection.vue";
import ZerodhaSection from "@/section/Home/ZerodhaSection.vue";
import SupportSection from "@/section/Home/SupportSection.vue";
import GetFreeDemoButton from "@/components/GetFreeDemoButton.vue";
import ZerodhaCards from "@/components/ZerodhaCards.vue";
</script>
