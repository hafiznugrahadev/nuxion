<script setup lang="ts">
import { ProgressRoot, ProgressIndicator } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

/**
 * Astryx linear progress: track fill with an accent indicator, fully
 * rounded ends.
 */
const props = withDefaults(
  defineProps<{
    /** 0-100 */
    modelValue?: number;
    class?: HTMLAttributes['class'];
  }>(),
  { modelValue: 0 },
);
</script>

<template>
  <ProgressRoot
    :model-value="props.modelValue"
    class="relative h-1 w-full overflow-hidden rounded-full bg-track"
    :class="cn(props.class)"
  >
    <ProgressIndicator
      class="h-full rounded-full bg-accent-bg transition-transform duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none"
      :style="{ transform: `translateX(-${100 - props.modelValue}%)` }"
    />
  </ProgressRoot>
</template>
