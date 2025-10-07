<template>
  <section ref="stepsSection" class="lg:py-40 py-10 bg-white text-center overflow-hidden">
    <h2 class="text-3xl md:text-4xl p-3 lg:p-0 font-bold mb-4">
      Start Trading in 3 Easy Steps
    </h2>
    <p class="text-gray-500 mb-12">
      Connect. Choose. Trade — It’s That Simple.
    </p>

    <div class="flex flex-col md:flex-row gap-8 justify-center items-center px-4">
      
      <div 
        v-for="(step, index) in steps" 
        :key="index"
        :class="['step-card', { 'is-visible': areStepsVisible }]"
        :style="{ transitionDelay: `${index * 200}ms` }"
        class="relative border border-gray-200 rounded-2xl p-6 w-full md:w-1/4 shadow-sm hover:shadow-lg transition-shadow duration-300"
      >
        <div class="absolute left-16 top-0 -translate-x-1/2 -translate-y-1/2">
          <span class="bg-black text-white text-xs font-semibold px-4 py-2 rounded-full">
            {{ step.title }}
          </span>
        </div>
        <p class="text-gray-800 text-sm mt-4 font-semibold">
          {{ step.description }}
        </p>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const stepsSection = ref(null);
const areStepsVisible = ref(false);

// Data for the steps to make the template cleaner
const steps = [
  { title: 'Step 1', description: 'Link your Indian broker account (Groww, Zerodha, Upstox, etc.) securely in seconds.' },
  { title: 'Step 2', description: 'Choose from a wide range of expertly curated investment strategies.' },
  { title: 'Step 3', description: 'Execute trades with a single click and watch your portfolio grow.' }
];

let observer = null;

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          areStepsVisible.value = true;
        } else {
          // This line resets the animation when you scroll away
          areStepsVisible.value = false;
        }
      });
    },
    {
      threshold: 0.5 // Start animation when 50% of the section is visible
    }
  );

  if (stepsSection.value) {
    observer.observe(stepsSection.value);
  }
});

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
  }
});
</script>

<style scoped>
.step-card {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.step-card.is-visible {
  opacity: 1;
  transform: translateY(0);
}
</style>