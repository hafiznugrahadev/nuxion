<script setup lang="ts">
import { PopoverRoot, PopoverTrigger, PopoverPortal, PopoverContent } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

/**
 * Generic Astryx popover surface: popover fill, hairline border, 12px
 * corners, medium shadow. The default slot is the trigger (as-child); panel content is the
 * `#content` slot.
 */
const props = withDefaults(
  defineProps<{
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    class?: HTMLAttributes['class'];
  }>(),
  { side: 'bottom', align: 'center' },
);

const open = defineModel<boolean>('open');
</script>

<template>
  <PopoverRoot v-model:open="open">
    <PopoverTrigger as-child><slot /></PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        :side="side"
        :align="align"
        :side-offset="8"
        :class="
          cn(
            'z-50 w-72 rounded-lg p-4 border border-border bg-popover text-sm text-primary shadow-md outline-none',
            props.class,
          )
        "
      >
        <slot name="content" />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
