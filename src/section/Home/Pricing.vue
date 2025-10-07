<template>
  <div class="antialiased">
    <!-- hero sction -->
    <section class="relative px-4 md:pt-20 md:pb-60 text-center text-white">
      <!-- Background image -->
      <img
        src="/src/assets/BGMain.webp"
        alt="Background"
        class="absolute inset-0 z-[-10] h-full w-full object-cover"
      />

      <!-- Top shadow overlay -->
      <div
        class="absolute top-0 left-0 right-0 h-80 z-[-5] bg-gradient-to-b from-black/100 to-transparent"
      ></div>

      <!-- Content -->
      <div class="container mx-auto py-12 md:py-0">
        <p
          class="mx-auto mb-6 max-w-md rounded-full bg-white/10 p-2 text-xs md:text-sm text-gray-200 text-opacity-90"
        >
          Trusted by 700,000+ creative teams, marketers, and designers
        </p>
        <h1 class="md:text-4xl text-2xl md:font-extrabold font-bold leading-tight md:leading-tight text-white mb-6 md:mb-0">
          Choose the plan that fits<br />your business needs!
        </h1>
        <div class="block md:hidden">
          <PricingCard />
        </div>
      </div>
    </section>

    <!-- card section -->
    <section class="px-4 hidden md:block">
      <div class="container relative mx-auto -mt-48 max-w-5xl">
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div
            class="flex min-h-[540px] flex-col rounded-xl border border-gray-200 bg-white p-8 shadow-lg"
          >
            <h3 class="text-center text-lg font-semibold text-gray-500">
              Standard
            </h3>
            <div class="my-4 text-center">
              <span class="text-4xl font-bold text-gray-900">₹10,000</span>
              <p class="text-sm text-gray-500">user/monthly</p>
            </div>
            <button
              class="w-full rounded-md border border-gray-400 bg-transparent py-2.5 font-semibold text-gray-800 transition hover:bg-gray-100"
            >
              Activate
            </button>
            <ul class="mt-8 flex-grow space-y-4 text-gray-600">
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>10 Brokers Limit</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>25,000 Orders Limit</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Unlimited Copy Trading</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Unlimited Strategies Creation</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Telegram Automation</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Supports MT 4&5</span>
              </li>
            </ul>
          </div>

          <div
            class="relative flex min-h-[540px] flex-col rounded-xl border-2 border-green-500 bg-white p-8 shadow-2xl"
          >
            <div class="absolute -top-3.5 left-1/2 -translate-x-1/2 transform">
              <span
                class="rounded-full bg-green-500 px-4 py-1.5 text-xs font-bold uppercase text-white"
              >
                Most Popular
              </span>
            </div>
            <h3 class="text-center text-lg font-semibold text-gray-500">
              Enterprise
            </h3>
            <div class="my-4 text-center">
              <span class="text-4xl font-bold text-gray-900">₹10,000</span>
              <p class="text-sm text-gray-500">user/monthly</p>
            </div>
            <button
              class="w-full rounded-md bg-green-500 py-2.5 font-semibold text-white shadow-md transition hover:bg-green-600"
            >
              Activate
            </button>
            <ul class="mt-8 flex-grow space-y-4 text-gray-600">
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>50 Builders Limit</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>25,000 Creators App</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Unlimited Copy Trading</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Unlimited Strategies Creation</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Telegram Automation</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Supports MT 4&5</span>
              </li>
            </ul>
          </div>

          <div
            class="flex min-h-[540px] flex-col rounded-xl border border-gray-200 bg-white p-8 shadow-lg"
          >
            <h3 class="text-center text-lg font-semibold text-gray-500">
              Ultimate
            </h3>
            <div class="my-4 text-center">
              <span class="text-4xl font-bold text-gray-900">₹50,000</span>
              <p class="text-sm text-gray-500">user/monthly</p>
            </div>
            <button
              class="w-full rounded-md border border-gray-400 bg-transparent py-2.5 font-semibold text-gray-800 transition hover:bg-gray-100"
            >
              Activate
            </button>
            <ul class="mt-8 flex-grow space-y-4 text-gray-600">
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>10 Brokers Limit</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>25,000 Orders Limit</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Unlimited Copy Trading</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Unlimited Strategies Creation</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Telegram Automation</span>
              </li>
              <li class="flex items-center gap-3">
                <img
                  src="/src/assets/tick.svg"
                  alt="Checkmark icon"
                  class="h-5 w-5"
                />
                <span>Supports MT 4&5</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="px-4 py-28">
      <div
        class="container mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-2"
      >
        <div class="rounded-xl bg-black p-8 text-white">
          <h2 class="mb-4 text-2xl font-bold">Custom Whitelabel Solution</h2>
          <p class="mb-6 text-gray-400">
            Send a DM on our social to get the small meeting of your product
            cycle on a daily call on On-Demand Bespoke Suite.
          </p>
          <div class="mb-6">
            <p class="text-sm text-gray-400">Starting from</p>
            <p class="text-3xl font-bold">
              ₹20,000
              <span class="text-lg font-medium text-gray-400">/monthly</span>
            </p>
          </div>
          <button
            class="w-full rounded-md border border-gray-600 bg-transparent py-2.5 font-semibold transition hover:bg-gray-800"
          >
            Schedule a demo
          </button>
        </div>

        <div
          class="relative flex flex-col justify-between rounded-xl border bg-white p-8"
        >
          <div class="flex-grow">
            <img
              class="absolute bottom-0 text-gray-100 right-0 h-20 w-28"
              src="/src/assets/Vector.png"
              alt="Quote Icon"
            />

            <Transition name="slide-right" mode="out-in">
              <div class="relative" :key="currentIndex">
                <p class="mb-4 text-gray-700">
                  "{{ currentTestimonial.quote }}"
                </p>
                <div class="flex items-center gap-3">
                  <img
                    :src="currentTestimonial.avatar"
                    :alt="currentTestimonial.name"
                    class="h-10 w-10 rounded-full"
                  />
                  <div>
                    <p class="font-semibold text-gray-900">
                      {{ currentTestimonial.name }}
                    </p>
                    <p class="text-sm text-gray-500">
                      {{ currentTestimonial.title }}
                    </p>
                  </div>
                </div>
              </div>
            </Transition>
          </div>

          <div class="relative mt-8 flex justify-center gap-2 pt-4">
            <button
              v-for="(_, index) in testimonials"
              :key="index"
              @click="goToSlide(index)"
              :class="[
                'h-1.5 w-10 rounded-full transition-colors duration-300',
                currentIndex === index
                  ? 'bg-gray-800'
                  : 'bg-gray-300 hover:bg-gray-400',
              ]"
              :aria-label="'Go to slide ' + (index + 1)"
            ></button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from "vue";
import PricingCard from "@/components/icons/PricingCard.vue";

// --- Carousel Logic ---
const testimonials = [
  {
    quote:
      "The integration seems flawless. Now we understand why organizations rely on you for increased productivity. The Blueprint feature is essentially great.",
    name: "Aakash-Kamal Tylor",
    title: "CEO at Future Crop",
    avatar: "https://i.pravatar.cc/40?u=aakash",
  },
  {
    quote:
      "Using this platform has boosted our team's efficiency by 40%. The UI is clean, intuitive, and a joy to use on a daily basis.",
    name: "Sarah Johnson",
    title: "Marketing Head at Innovate Inc.",
    avatar: "https://i.pravatar.cc/40?u=sarah",
  },
  {
    quote:
      "A game-changer for our workflow. The automation features have saved us countless hours of manual work. Highly recommended!",
    name: "Michael Chen",
    title: "Lead Developer at Tech Solutions",
    avatar: "https://i.pravatar.cc/40?u=michael",
  },
];

const currentIndex = ref(0);
let carouselInterval = null;

const currentTestimonial = computed(() => {
  return testimonials[currentIndex.value];
});

// Function to start the automatic slide transition
const startCarousel = () => {
  carouselInterval = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % testimonials.length;
  }, 3000); // Change slide every 5 seconds
};

// Function to navigate to a specific slide and reset the timer
const goToSlide = (index) => {
  currentIndex.value = index;
  clearInterval(carouselInterval);
  startCarousel();
};

onMounted(() => {
  startCarousel();
});

onUnmounted(() => {
  clearInterval(carouselInterval);
});
</script>

<style scoped>
/* Main font for the component */
.antialiased {
  font-family: "Manrope", sans-serif;
}

/* CSS for the slide transition */
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.5s ease-in-out;
}

.slide-right-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-right-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}
</style>
