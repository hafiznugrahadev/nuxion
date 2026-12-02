<script setup lang="ts">
import type { CheckboxRootEmits, CheckboxRootProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { CheckboxIndicator, CheckboxRoot, useForwardPropsEmits } from 'reka-ui';
import { cn } from '~/lib/utils';

// Astryx checkbox: 18px box, 4px corners, strong border unchecked; checked
// fills the accent with an on-accent check glyph. Vue 3.5's reactive props
// rest-spread omits `class` without an extra dependency.
const { class: _c, ...delegatedProps } = defineProps<
  CheckboxRootProps & { class?: HTMLAttributes['class'] }
>();
const emits = defineEmits<CheckboxRootEmits>();

const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <CheckboxRoot
    v-slot="slotProps"
    data-slot="checkbox"
    v-bind="forwarded"
    :class="
      cn(
        'peer size-[18px] shrink-0 rounded-sm border-2 border-input bg-surface focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--color-accent) transition-[background-color,color,transform,opacity] duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-error data-[state=checked]:border-accent data-[state=checked]:bg-accent-bg data-[state=checked]:text-on-accent data-[state=indeterminate]:border-accent data-[state=indeterminate]:bg-accent-bg data-[state=indeterminate]:text-on-accent',
        _c,
      )
    "
  >
    <CheckboxIndicator
      data-slot="checkbox-indicator"
      class="grid place-content-center text-current transition-none"
    >
      <slot v-bind="slotProps">
        <AppIcon name="check" :size="14" />
      </slot>
    </CheckboxIndicator>
  </CheckboxRoot>
</template>
