<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

function firstPagePath(item: ContentNavigationItem): string {
  let current = item
  while (current.children?.length) {
    current = current.children[0]!
  }

  return current.path
}

const route = useRoute()
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

const links = computed(() => {
  const nav = navigation?.value || []
  return nav
    .filter(item => item.children?.length)
    .map(item => ({
      label: item.title,
      icon: item.icon as string | undefined,
      to: firstPagePath(item),
      active: route.path === item.path || route.path.startsWith(`${item.path}/`),
    }))
})
</script>

<template>
  <nav
    v-if="links.length"
    class="
      lg:flex
      gap-0.5 hidden items-center
    "
  >
    <UButton
      v-for="link in links"
      :key="link.to"
      :to="link.to"
      :icon="link.icon"
      :color="link.active ? 'primary' : 'neutral'"
      :variant="link.active ? 'soft' : 'ghost'"
      size="sm"
    >
      {{ link.label }}
    </UButton>
  </nav>
</template>
