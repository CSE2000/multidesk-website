<template>
  <section class="p-4">
    <main class="bg-white rounded-lg">
      <!-- Enterprise Plan -->
      <div
        class="p-4 border-b-2 border-gray-200"
      >
        <div class="flex items-center justify-between">
          <p class="text-medium text-gray-500">Enterprise</p>
          <span class="text-xs md:text-sm bg-green-600 text-white px-2 py-1 rounded-full"
            >Most Popular</span
          >
        </div>
        <div class="mt-2">
          <p class="text-2xl text-gray-900 flex justify-start">
            ₹10,000
            <span class="text-xs text-gray-500 my-2 mx-2">/user/monthly</span>
          </p>
        </div>
      </div>

      <!-- Standard Plan -->
      <div class="p-4 border-b-2 border-gray-200">
        <p class="text-medium text-gray-500 flex justify-start">Standard</p>
        <div class="mt-2">
          <p class="text-2xl text-gray-900 flex justify-start">
            ₹20,000
            <span class="text-xs text-gray-500 my-2 mx-2">/user/monthly</span>
          </p>
        </div>
      </div>

      <!-- Ultimate Plan -->
      <div class="p-4 rounded-b-lg">
        <p class="text-medium text-gray-500 flex justify-start">Ultimate</p>
        <div class="mt-2">
          <p class="text-2xl text-gray-900 flex justify-start">
            ₹50,000
            <span class="text-xs text-gray-500 my-2 mx-2">/user/monthly</span>
          </p>
        </div>
      </div>
    </main>
  </section>
</template>
