<template>
  <div class="relative">
    <!-- Navbar -->
    <nav
      class="fixed top-0 left-0 w-full z-50 flex h-16 items-center justify-between bg-black md:bg-white px-6 shadow-sm md:px-28"
    >
      <!-- Logo -->
      <div>
        <img
          src="/src/assets/LogoMain.svg"
          alt="Logo"
          class="h-10 invert md:invert-0"
        />
      </div>

      <!-- Mobile Toggle Button -->
      <button
        class="flex h-10 w-10 items-center justify-center md:hidden text-2xl text-white md:text-black"
        @click="menuOpen = !menuOpen"
        aria-label="Toggle menu"
      >
        <i :class="menuOpen ? 'pi pi-times' : 'pi pi-bars'"></i>
      </button>

      <!-- Desktop Menu -->
      <ul class="hidden list-none items-center gap-6 p-4 md:flex">
        <router-link
          to="/"
          class="cursor-pointer font-medium text-[#787878] transition-colors duration-200 hover:text-black hover:underline"
          exact-active-class="text-black underline"
        >
          Home
        </router-link>

        <li>
          <a
            href="#feature"
            class="cursor-pointer font-medium text-[#787878] transition-colors duration-200 hover:text-black hover:underline"
          >
            Feature
          </a>
        </li>

        <router-link
          to="/pricing"
          class="cursor-pointer font-medium text-[#787878] transition-colors duration-200 hover:text-black hover:underline"
          exact-active-class="text-black underline"
        >
          Pricing
        </router-link>

        <li
          class="relative cursor-pointer overflow-hidden rounded bg-black p-1 px-8 text-sm font-medium text-white transition-transform duration-300 hover:scale-105"
        >
          <span class="relative z-10">Get Started</span>
          <span
            class="absolute inset-0 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:animate-shine"
          ></span>
        </li>
      </ul>
    </nav>

    <!-- Full-Width Mobile Menu Overlay -->
    <transition name="slide-right">
      <div
        v-if="menuOpen"
        class="fixed top-16 right-0 z-40 h-[calc(100vh-4rem)] w-full bg-black text-white px-6 py-6 md:hidden"
      >
        <nav class="flex flex-col space-y-6 text-lg">
          <router-link
            to="/"
            @click="menuOpen = false"
            class="block border-b border-gray-700 pb-2 text-lg"
            exact-active-class="text-white underline"
          >
            Home
          </router-link>

          <a
            href="#feature"
            @click="menuOpen = false"
            class="block border-b border-gray-700 pb-2 text-lg"
          >
            Feature
          </a>

          <router-link
            to="/pricing"
            @click="menuOpen = false"
            class="block border-b border-gray-700 pb-2 text-lg"
            exact-active-class="text-white underline"
          >
            Pricing
          </router-link>
        </nav>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from "vue";

const menuOpen = ref(false);
</script>

<style scoped>
/* Full-screen right slide */
.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.3s ease-in-out;
}
.slide-right-enter-from {
  transform: translateX(100%);
}
.slide-right-leave-to {
  transform: translateX(100%);
}

/* Shine effect for desktop button */
@keyframes shine {
  0% {
    transform: translateX(-100%);
  }
  50% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(100%);
  }
}
.before\:animate-shine::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
  animation: shine 2s linear infinite;
}
</style>
