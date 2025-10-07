<template>
    <div class="flex p-4   md:p-40 items-center justify-center bg-white">
        <div class="relative w-full max-w-5xl overflow-hidden -mt-20 md:-mt-40 rounded-xl bg-green-600 p-4 md:p-12 text-center text-white shadow-lg">
            <!-- Decorative SVGs: Hide on small screens -->
            <div class="hidden md:block absolute top-10 left-16 -translate-x-1/4 -translate-y-1/4 transform">
                <img src="/src/assets/Vector1.svg" alt="Decorative" width="250" height="250" class="opacity-70" />
            </div>
            <div class="hidden md:block absolute bottom-8 right-16 translate-x-1/4 translate-y-1/4 transform">
                <img src="/src/assets/Vector2.svg" alt="Decorative" width="250" height="250" class="opacity-70 text-gray-300" />
            </div>
            <div class="relative z-10">
                <h2 class="font-script mb-3 text-2xl leading-snug md:text-4xl">
                    Join countless Indian businesses<br class="hidden sm:block" />
                    who Trust Zoho Books as their accounting partner
                </h2>
                <p class="mx-auto mb-4 max-w-xs sm:max-w-xl text-green-100 text-xs sm:text-sm md:text-base font-redhat">
                    Zoho Books is a powerful financial platform for your business. Manage your finances, automate business workflows, and help you work collectively across departments. You can work with your colleagues and accountants, and also know the pulse of your business.
                </p>
                <button class="rounded-lg bg-white px-4 py-2 font-semibold text-green-700 shadow-md transition-transform hover:scale-105 text-xs sm:text-sm md:text-base">
                    Sign Up Now
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
// This component is static, so no script logic is needed.
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');

.font-script {
    font-family: 'Caveat', cursive;
}
</style>
