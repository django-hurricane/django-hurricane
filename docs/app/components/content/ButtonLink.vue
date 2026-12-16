<script setup lang="ts">
import type { PropType } from 'vue'

const props = defineProps({
  blank: {
    type: Boolean,
    required: false,
    default: false,
  },
  href: {
    type: String,
    default: '',
  },
  icon: {
    type: String,
    default: '',
  },
  size: {
    type: String as PropType<'small' | 'medium' | 'large' | 'giant'>,
    default: 'medium',
  },
  transparent: {
    type: Boolean,
    default: false,
  },
})

const classes = computed(() => [
  'button-link',
  `size-${props.size}`,
  { transparent: props.transparent },
])
</script>

<template>
  <a
    v-if="props.blank"
    :class="classes"
    :href="props.href"
    target="_blank"
    rel="noopener noreferrer"
  >
    <UIcon v-if="props.icon" :name="props.icon" class="button-link-icon" />
    <slot mdc-unwrap="p ul li" />
  </a>
  <NuxtLink
    v-else
    :class="classes"
    :to="props.href"
  >
    <UIcon v-if="props.icon" :name="props.icon" class="button-link-icon" />
    <slot mdc-unwrap="p ul li" />
  </NuxtLink>
</template>

<style scoped>
.button-link {
  --button-primary: #0c4b33;
  --button-secondary: #20aa76;

  display: inline-flex;
  flex: none;
  align-items: center;
  margin-inline-end: 1rem;
  margin-block-end: 0.75rem;
  border-radius: 0.375rem;
  border: 1px solid transparent;
  font-weight: 700;
  text-decoration: none;
  color: #fff;
  background-color: var(--button-primary);
  transition:
    color 100ms ease-in-out,
    background-color 100ms ease-in-out;
}
.button-link:hover {
  background-color: var(--button-secondary);
}
.button-link:focus-visible {
  outline: 2px solid var(--button-secondary);
  outline-offset: 2px;
}

.button-link-icon {
  margin-inline-end: 0.25rem;
}

.size-small {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
}
.size-medium {
  padding: 0.625rem 1.25rem;
  font-size: 1rem;
  line-height: 1.5rem;
}
.size-large {
  padding: 0.75rem 1.5rem;
  font-size: 1.125rem;
  line-height: 1.75rem;
}
.size-giant {
  padding: 1rem 2rem;
  font-size: 1.125rem;
  line-height: 1.75rem;
}

.transparent {
  background-color: transparent;
  border-color: var(--button-primary);
  color: var(--button-primary);
}
.transparent:hover {
  background-color: var(--button-primary);
  color: #fff;
}

:global(.dark) .button-link {
  --button-primary: #20aa76;
  --button-secondary: #44b78b;
}
:global(.dark) .transparent {
  color: #89e7c3;
  border-color: #44b78b;
}
:global(.dark) .transparent:hover {
  background-color: #20aa76;
  color: #fff;
}
</style>
