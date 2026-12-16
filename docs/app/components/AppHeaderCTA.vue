<script setup lang="ts">
const appConfig = useAppConfig()

const socials = computed(() => {
  const entries = Object.entries(appConfig.socials || {})
  return entries
    .filter(([key]) => key !== 'github')
    .map(([key, to]) => ({
      key,
      to: String(to),
      icon: `i-simple-icons-${key}`,
      label: key.charAt(0).toUpperCase() + key.slice(1),
    }))
})
</script>

<template>
  <div
    class="
      lg:flex
      gap-1.5 hidden items-center
    "
  >
    <UContentSearchButton
      :collapsed="false"
      variant="soft"
      class="min-w-40"
      :ui="{
        leadingIcon: 'size-4 mx-0.5',
      }"
    />

    <UButton
      v-for="social in socials"
      :key="social.key"
      :to="social.to"
      :icon="social.icon"
      :aria-label="social.label"
      target="_blank"
      color="neutral"
      variant="ghost"
    />
  </div>
</template>
