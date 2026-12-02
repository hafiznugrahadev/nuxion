<script setup lang="ts">
import { ToggleGroupRoot, ToggleGroupItem } from 'reka-ui';
import { useAttrs, type HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

export interface ToggleOption {
  value: string;
  label: string;
  /** Lucide icon name (optional). */
  icon?: string;
}

/**
 * Astryx toggle set: pressed items take the neutral fill (filter/selection semantics).
 */
const props = withDefaults(
  defineProps<{
    options: ToggleOption[];
    type?: 'single' | 'multiple';
    class?: HTMLAttributes['class'];
  }>(),
  { type: 'single' },
);

const attrs = useAttrs();

function controlAria() {
  return {
    'aria-describedby': attrs['aria-describedby'] as string | undefined,
    'aria-invalid': attrs['aria-invalid'] as HTMLAttributes['aria-invalid'],
  };
}

const model = defineModel<string | string[]>('modelValue');
</script>

<template>
  <ToggleGroupRoot
    v-model="model"
    :type="type"
    :class="cn('flex flex-wrap items-center gap-2', props.class)"
  >
    <ToggleGroupItem
      v-for="opt in options"
      :key="opt.value"
      :value="opt.value"
      v-bind="controlAria()"
      class="touch-target relative inline-flex items-center gap-2 px-3 text-sm font-medium rounded-md text-secondary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--color-accent) transition-[background-color,color,transform,opacity] duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none hover:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] active:bg-[linear-gradient(var(--color-overlay-pressed),var(--color-overlay-pressed))] active:scale-[0.98] motion-reduce:transform-none aria-pressed:bg-neutral aria-pressed:text-primary h-(--size-element-md)"
    >
      <AppIcon v-if="opt.icon" :name="opt.icon" :size="18" />
      {{ opt.label }}
    </ToggleGroupItem>
  </ToggleGroupRoot>
</template>
