<script setup lang="ts">
interface Props {
  threadSlug: string
  lang?: string
}

const props = withDefaults(defineProps<Props>(), {
  lang: 'en',
})

const [
  { data: comments, error: commentsError, status: commentsStatus },
  { data: reactions, error: reactionsError, status: reactionsStatus },
] = await Promise.all([
  useCommunityComments(() => props.threadSlug),
  useCommunityReactions(() => props.threadSlug),
])

/** True when the community API could not be reached. */
const loadFailed = computed(() =>
  commentsStatus.value === 'error'
  || !!commentsError.value
  || reactionsStatus.value === 'error'
  || !!reactionsError.value,
)

const hasLoadedOnce = ref(commentsStatus.value === 'success')
watch(commentsStatus, (status) => {
  if (status === 'success')
    hasLoadedOnce.value = true
})

const showWidgets = computed(() => !loadFailed.value && hasLoadedOnce.value)
</script>

<template>
  <div
    v-if="loadFailed"
    id="docsComments"
    class="community-widget my-8"
    role="status"
  >
    <p class="text-sm text-muted text-center">
      Community features are temporarily unavailable.
    </p>
  </div>
  <div
    v-else-if="showWidgets"
    id="docsComments"
    class="community-widget my-8 gap-6 flex flex-col"
  >
    <CommunityReactions
      :thread-slug="threadSlug"
      :reactions="reactions ?? { counts: {}, active: [] }"
      :lang="lang"
    />
    <CommunityComments
      :thread-slug="threadSlug"
      :comments="comments ?? []"
      :lang="lang"
    />
  </div>
</template>
