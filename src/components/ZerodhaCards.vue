<template>
  <div
    class="relative w-full h-[28rem] bg-gray-50 overflow-hidden flex items-center justify-center"
  >
    <div
      class="relative w-72 h-64 sm:w-96 sm:h-72 md:w-[28rem] md:h-[18rem] lg:h-[20rem]"
    >
      <div
        v-for="(card, index) in cards"
        :key="index"
        :class="[
          'absolute rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-pointer',
          'w-28 h-20 sm:w-32 sm:h-24 md:w-45 md:h-25 lg:w-75 lg:h-35',
          card.color,
          card.rotation,
          card.position,
          card.zIndex,
        ]"
      >
        <div class="relative flex items-center justify-center h-full">
          <!-- Shadow Images side-by-side -->
          <div class="flex gap-1 z-0">
            <img
              src="../assets/shadowImg1.svg"
              alt="shadow 1"
              class="w-14 sm:w-16 md:w-20 lg:w-30 opacity-60"
            />
            <img
              src="../assets/shadowImg2.svg"
              alt="shadow 2"
              class="w-14 sm:w-16 md:w-20 lg:w-34 opacity-70"
            />
          </div>

          <!-- Zerodha Image on top of both shadows -->
          <img
            src="../assets/ZerodhaImg.svg"
            alt="zerodha"
            class="absolute z-10 w-16 sm:w-20 md:w-30 lg:w-40"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const cards = [
  {
    color: "bg-[#00B24A]",
    rotation: "rotate-12",
    position: "-top-4 right-85",
    zIndex: "z-30",
  },
  {
    color: "bg-[#D64242]",
    rotation: "-rotate-0",
    position: "top-28 right-130",
    zIndex: "z-20",
  },
  {
    color: "bg-[#07A0FF]",
    rotation: "-rotate-4",
    position: "bottom-18 left-20",
    zIndex: "z-40",
  },
  {
    color: "bg-[#7400B2]",
    rotation: "-rotate-2",
    position: "-top-4 left-70",
    zIndex: "z-50",
  },
  {
    color: "bg-[#908816]",
    rotation: "-rotate-4",
    position: "-bottom-12 right-65",
    zIndex: "z-30",
  },
  {
    color: "bg-[#123BB6]",
    rotation: "-rotate-16",
    position: "-bottom-2 left-90",
    zIndex: "z-60",
  },
];
</script>
