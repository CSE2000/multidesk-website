<template>
  <section
    ref="animatedSection"
    class="relative flex flex-col items-center justify-center overflow-hidden bg-cover bg-center px-4 pt-16  text-center text-white lg:min-h-screen lg:pt-20"
    style="background-image: url('/src/assets/BGMain.webp');"
  >
    <h1 class="text-4xl font-bold leading-tight md:text-5xl">
      One app for all things money
    </h1>

    <div
        class="absolute top-0 left-0 right-0 h-90 z-[-5] bg-gradient-to-b from-black/100 to-transparent"
      ></div>
    <p class="mt-4 mb-8 max-w-xl text-sm text-gray-300 md:text-base">
      Join millions of others we help keep safe from online scams and cyberthreats.
      Check suspicious messages or offers with our new AI-powered Avast Assistant.
    </p>

    <div class="mb-10 flex flex-col items-center justify-center gap-4 md:flex-row">
      <button class="w-full bg-white px-10 py-3 text-sm font-semibold text-[#1d0047] shadow-md transition hover:bg-gray-100 animate-pulse-on-hover rounded-full md:w-auto">
        Get Started
      </button>
      <button class="w-full rounded-full border border-white px-10 py-3 text-sm font-semibold transition hover:bg-white hover:text-[#1d0047] md:w-auto">
        Book a Demo
      </button>
    </div>

    <div class="relative mx-auto mt-12 w-full max-w-4xl lg:max-w-5xl">
      <div :class="['overflow-hidden rounded-xl border border-gray-300 bg-gray-200 shadow-xl', { 'animate-slide-up': isInView }]">
        <img src="/src/assets/Hero.svg" alt="Dashboard Preview" class="h-auto w-full object-cover" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const animatedSection = ref(null);
const isInView = ref(false);
let observer = null;

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isInView.value = true;
        } else {
          isInView.value = false;
        }
      });
    },
    {
      threshold: 0.2 // Trigger when 20% of the section is visible
    }
  );

  if (animatedSection.value) {
    observer.observe(animatedSection.value);
  }
});

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
  }
});
</script>

<style scoped>
@keyframes slideUp {
  0% {
    opacity: 0;
    transform: translateY(30px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.02);
  }
  100% {
    transform: scale(1);
  }
}

.animate-slide-up {
  animation: slideUp 1s ease-out forwards;
}

.animate-pulse-on-hover:hover {
  animation: pulse 0.5s ease-in-out infinite;
}
</style>