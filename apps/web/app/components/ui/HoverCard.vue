<script setup lang="ts">
import { HoverCardRoot, HoverCardTrigger, HoverCardPortal, HoverCardContent } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

/**
 * Astryx surface on hover: popover fill, hairline border, 12px corners,
 * medium shadow. The default slot is the trigger; content goes in `#content`.
 */
const props = withDefaults(
  defineProps<{
    side?: 'top' | 'right' | 'bottom' | 'left';
    class?: HTMLAttributes['class'];
  }>(),
  { side: 'bottom' },
);
</script>

<template>
  <HoverCardRoot :open-delay="200" :close-delay="150">
    <HoverCardTrigger as-child><slot /></HoverCardTrigger>
    <HoverCardPortal>
      <HoverCardContent
        :side="side"
        :side-offset="8"
        :class="
          cn(
            'z-50 w-72 rounded-lg p-4 border border-border bg-popover text-sm text-primary shadow-md outline-none',
            props.class,
          )
        "
      >
        <slot name="content" />
      </HoverCardContent>
    </HoverCardPortal>
  </HoverCardRoot>
</template>
