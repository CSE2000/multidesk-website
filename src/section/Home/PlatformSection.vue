<template>
  <section class="lg:py-20 py-0  px-4 md:px-8 bg-white overflow-x-hidden">
    <div class="max-w-5xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          One Platform. Three Powerful Ways to Trade
        </h2>
        <p class="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
          Whether you’re a hands-on trader, a strategy follower, or a code-driven automator — MultiDesk gives you everything you need, all in one dashboard.
        </p>
      </div>

      <div 
        ref="webhookSection"
        :class="['feature-section', { 'animate-slide-in-right': isWebhookVisible }]"
      >
        <div class="flex flex-col md:flex-row items-center mb-16 gap-10">
          <div class="md:w-1/2 w-full">
            <div class="bg-gray-100 rounded-xl overflow-hidden shadow-md border border-gray-200">
              <img src="/src/assets/webhook.svg" alt="Webhook" class="w-full h-auto object-cover" />
            </div>
          </div>
          <div class="md:w-1/2 w-full text-left">
            <h3 class="text-xl md:text-2xl font-semibold mb-4">
              Webhook Automate trades with your own signals
            </h3>
            <p class="text-gray-600 mb-4 text-sm md:text-base">
              Trigger orders instantly using trusted third-party tools via secure webhooks.
            </p>
            <ul class="text-gray-800 text-sm md:text-base space-y-2">
              <li>
                <img src="/src/assets/tick.svg" alt="tick" style="display:inline-block;width:1em;height:1em;vertical-align:middle;margin-right:0.5em;" />
                Trigger trades using alerts or messages
              </li>
              <li>
                <img src="/src/assets/tick.svg" alt="tick" style="display:inline-block;width:1em;height:1em;vertical-align:middle;margin-right:0.5em;" />
                Set rules like quantity, stop-loss, take-profit
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div 
        ref="copyTradeSection"
        :class="['feature-section', { 'animate-slide-in-left': isCopyTradeVisible }]"
      >
        <div class="flex flex-col md:flex-row-reverse items-center mb-16 gap-10">
          <div class="md:w-1/2 w-full">
            <div class="bg-gray-100 rounded-xl overflow-hidden shadow-md border border-gray-200">
              <img src="/src/assets/CopyTrade.svg" alt="Copy Trading" class="w-full h-auto object-cover" />
            </div>
          </div>
          <div class="md:w-1/2 w-full text-left">
            <h3 class="text-xl md:text-2xl font-semibold mb-4">
              Copy Trading – Follow proven traders—automatically
            </h3>
            <p class="text-gray-600 mb-4 text-sm md:text-base">
              MultiDesk lets you connect with top-performing experts, with full transparency and safety.
            </p>
            <ul class="text-gray-800 text-sm md:text-base space-y-2">
              <li>
                <img src="/src/assets/tick.svg" alt="tick" style="display:inline-block;width:1em;height:1em;vertical-align:middle;margin-right:0.5em;" />
                Earn up to ₹12k per online task
              </li>
              <li>
                <img src="/src/assets/tick.svg" alt="tick" style="display:inline-block;width:1em;height:1em;vertical-align:middle;margin-right:0.5em;" />
                New tests every week
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div 
        ref="manualTradeSection"
        :class="['feature-section', { 'animate-slide-in-right': isManualTradeVisible }]"
      >
        <div class="flex flex-col md:flex-row items-center gap-10">
          <div class="md:w-1/2 w-full">
            <div class="bg-gray-100 rounded-xl overflow-hidden shadow-md border border-gray-200">
              <img src="/src/assets/Manual.svg" alt="Manual Trading" class="w-full h-auto object-cover" />
            </div>
          </div>
          <div class="md:w-1/2 w-full text-left">
            <h3 class="text-xl md:text-2xl font-semibold mb-4">
              Manual Trading – Take full control of your trades
            </h3>
            <p class="text-gray-600 mb-4 text-sm md:text-base">
              With MultiDesk, manage your manual trades across all major Indian brokers—Zerodha, Groww, Upstox—from a single, streamlined dashboard.
            </p>
            <ul class="text-gray-800 text-sm md:text-base space-y-2">
              <li>
                <img src="/src/assets/tick.svg" alt="tick" style="display:inline-block;width:1em;height:1em;vertical-align:middle;margin-right:0.5em;" />
                Place live orders with real-time execution
              </li>
              <li>
                <img src="/src/assets/tick.svg" alt="tick" style="display:inline-block;width:1em;height:1em;vertical-align:middle;margin-right:0.5em;" />
                New tests every week
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted , defineExpose } from 'vue';

// Create refs for each section to observe
const webhookSection = ref(null);
const copyTradeSection = ref(null);
const manualTradeSection = ref(null);

// Create boolean refs to control animation classes
const isWebhookVisible = ref(false);
const isCopyTradeVisible = ref(false);
const isManualTradeVisible = ref(false);

const observerOptions = {
  root: null,
  threshold: 0.2, // Trigger when 20% of the element is visible
};

let observer;

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Determine which element is intersecting and update its visibility
      if (entry.target === webhookSection.value) {
        isWebhookVisible.value = entry.isIntersecting;
      } else if (entry.target === copyTradeSection.value) {
        isCopyTradeVisible.value = entry.isIntersecting;
      } else if (entry.target === manualTradeSection.value) {
        isManualTradeVisible.value = entry.isIntersecting;
      }
    });
  }, observerOptions);

  // Observe each section
  if (webhookSection.value) observer.observe(webhookSection.value);
  if (copyTradeSection.value) observer.observe(copyTradeSection.value);
  if (manualTradeSection.value) observer.observe(manualTradeSection.value);
});

// Scroll to section method
const scrollToFeature = (feature) => {
  let target = null;
  if (feature === 'webhook') target = webhookSection;
  if (feature === 'copy') target = copyTradeSection;
  if (feature === 'manual') target = manualTradeSection;

  if (target?.value) {
    target.value.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
} 

// Expose the method to parent
defineExpose({ scrollToFeature });

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
  }
});
</script>

<style scoped>
/* Initial state for all animated sections */
.feature-section {
  opacity: 0;
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}

/* Keyframe Animations */
@keyframes slideInLeft {
  from {
    transform: translateX(-50px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideInRight {
  from {
    transform: translateX(50px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Animation Classes */
.animate-slide-in-left {
  animation: slideInLeft 0.8s ease-out forwards;
}

.animate-slide-in-right {
  animation: slideInRight 0.8s ease-out forwards;
}
</style>