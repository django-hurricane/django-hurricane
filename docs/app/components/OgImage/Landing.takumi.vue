<script lang="ts" setup>
// Docus Landing OG with PNG wordmark (default expects inline SVG).
const { title, description } = defineProps<{ title?: string, description?: string }>()
</script>

<template>
  <div
    class="
      bg-neutral-950 flex size-full flex-col justify-between px-[80px] py-[60px]
    "
  >
    <div
      class="
        top-0 right-0 absolute size-[700px]
        bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.04)_40%,transparent_70%)]
      "
    />
    <div
      class="
        top-0 right-0 absolute size-[350px]
        bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.08)_35%,transparent_65%)]
      "
    />

    <div class="flex w-full flex-1 flex-col justify-center">
      <div class="mb-8 flex justify-center">
        <img
          src="/logo.png"
          alt="Hurricane"
          width="290"
          height="48"
        >
      </div>
      <div
        v-if="title"
        class="mb-6 flex justify-center"
      >
        <h1
          class="
            m-0 font-bold text-white text-center text-[50px] leading-[1.1]
            wrap-break-word
          "
        >
          {{ title?.slice(0, 60) }}
        </h1>
      </div>
      <div
        v-if="description"
        class="flex justify-center"
      >
        <p
          class="
            m-0 text-neutral-400 text-center text-[28px] leading-[1.4]
            wrap-break-word
          "
        >
          {{ description?.slice(0, 200) }}
        </p>
      </div>
    </div>
  </div>
</template>
