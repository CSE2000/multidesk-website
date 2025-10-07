<template>
  <section class="-mt-8 lg:py-16 px-4 max-w-5xl mx-auto">
    <!-- Title -->
    <h2 class="text-2xl md:text-3xl font-semibold mb-10">
      Frequently Asked Questions
    </h2>

    <!-- FAQ List -->
    <div
      v-for="(faq, index) in faqs"
      :key="index"
      class="border-b border-gray-200 py-4 cursor-pointer"
    >
      <div class="flex justify-between items-center" @click="toggle(index)">
        <p class="text-sm md:text-base text-gray-800 font-semibold">
          {{ faq.question }}
        </p>
        <span class="text-2xl text-black font-bold">
          {{ openIndex === index ? '-' : '+' }}
        </span>
      </div>
      <transition name="fade">
        <div v-if="openIndex === index" class="mt-2 text-gray-600 text-sm md:text-base">
          {{ faq.answer }}
        </div>
      </transition>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const faqs = [
  {
    question: 'Are there any limits on invoices in Zoho Billing plans?',
    answer: 'No, Zoho Billing plans do not have any limits on the number of invoices you can create.',
  },
  {
    question: 'Can I upgrade or downgrade my plan anytime?',
    answer: 'Yes, you can upgrade or downgrade your plan at any time from your account settings.',
  },
  {
    question: 'Is my data secure with Zoho Billing?',
    answer: 'Absolutely! We use industry-standard security measures to protect your data.',
  },
  {
    question: 'Do you offer customer support?',
    answer: 'Yes, we offer 24/7 customer support via chat, email, and phone.',
  },
  {
    question: 'Can I integrate Zoho Billing with other apps?',
    answer: 'Zoho Billing supports integration with many popular business applications.',
  },
  {
    question: 'Is there a free trial available?',
    answer: 'Yes, we offer a 14-day free trial with access to all features.',
  },
]

const openIndex = ref(null)

function toggle(index) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
