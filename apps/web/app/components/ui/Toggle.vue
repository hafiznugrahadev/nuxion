<script setup lang="ts">
import { Toggle } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

/**
 * Astryx toggle button: a single icon/label button whose pressed state is
 * the neutral fill. Works standalone (v-model:pressed).
 */
const props = defineProps<{ class?: HTMLAttributes['class'] }>();

const pressed = defineModel<boolean>('pressed', { default: false });
</script>

<template>
  <Toggle
    v-model:pressed="pressed"
    :class="
      cn(
        // aria-pressed (not data-state): when a Tooltip wraps this toggle via
        // as-child, the merged element's data-state belongs to the TOOLTIP
        // (open/closed) and clobbers the toggle's on/off.
        'touch-target relative inline-flex items-center rounded-md text-secondary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--color-accent) transition-[background-color,color,transform,opacity] duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none hover:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] active:bg-[linear-gradient(var(--color-overlay-pressed),var(--color-overlay-pressed))] active:scale-[0.98] motion-reduce:transform-none aria-pressed:bg-neutral aria-pressed:text-primary size-(--size-element-md) justify-center',
        props.class,
      )
    "
  >
    <slot />
  </Toggle>
</template>
