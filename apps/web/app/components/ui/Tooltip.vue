<script setup lang="ts">
import {
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
  TooltipPortal,
  TooltipContent,
  TooltipArrow,
} from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

/**
 * Astryx tooltip: popover surface, hairline border, small radius, medium
 * shadow. The default slot is the trigger; the tooltip text
 * comes from the `text` prop or the `#content` slot.
 */
const props = defineProps<{
  text?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Suppress the tooltip (e.g. the trigger already shows a label). */
  disabled?: boolean;
  class?: HTMLAttributes['class'];
}>();
</script>

<template>
  <TooltipProvider :delay-duration="300">
    <TooltipRoot :disabled="disabled">
      <TooltipTrigger as-child><slot /></TooltipTrigger>
      <TooltipPortal>
        <TooltipContent
          :side="side ?? 'top'"
          :side-offset="6"
          :class="
            cn(
              'touch-target relative z-50 rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs font-medium text-primary shadow-md',
              props.class,
            )
          "
        >
          <slot name="content">{{ text }}</slot>
          <TooltipArrow class="fill-popover stroke-border" :width="8" :height="4" />
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
</template>
