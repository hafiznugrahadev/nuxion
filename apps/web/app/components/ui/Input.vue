<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

/**
 * Astryx text input base. Optional `prefixIcon` (Lucide icon name)
 * renders a non-interactive leading glyph with matching inset padding.
 */
const props = defineProps<{ class?: HTMLAttributes['class']; prefixIcon?: string }>();
const model = defineModel<string | number>();

// Fallthrough attrs (e.g. inputmode/maxlength from TextField) must reach the
// <input>, not the wrapping div used when a prefix icon is present.
defineOptions({ inheritAttrs: false });

const BASE =
  'flex h-(--size-element-md) w-full rounded-md border border-input bg-surface px-3 text-sm text-primary transition-colors duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none placeholder:text-secondary focus:outline-2 focus:outline-offset-[3px] focus:outline-(--color-accent) aria-invalid:border-error aria-invalid:outline-(--color-error) disabled:cursor-not-allowed disabled:opacity-50';
</script>

<template>
  <div v-if="prefixIcon" class="relative w-full">
    <AppIcon
      :name="prefixIcon"
      :size="18"
      class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-secondary"
    />
    <input v-bind="$attrs" v-model="model" :class="cn(BASE, 'pl-10', props.class)" />
  </div>
  <input v-else v-bind="$attrs" v-model="model" :class="cn(BASE, props.class)" />
</template>
