<script setup lang="ts">
import { CollapsibleRoot, CollapsibleTrigger, CollapsibleContent } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

/**
 * Astryx expander: a row trigger that reveals content inline (no card
 * chrome, unlike Accordion). Chevron rotates 180 degrees.
 */
const props = defineProps<{ title: string; class?: HTMLAttributes['class'] }>();

const open = defineModel<boolean>('open', { default: false });
</script>

<template>
  <CollapsibleRoot v-model:open="open" :class="cn('w-full', props.class)">
    <CollapsibleTrigger
      class="group flex w-full items-center justify-between gap-3 rounded-md py-2 text-left text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--color-accent) transition-[background-color,color,transform,opacity] duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none hover:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] active:bg-[linear-gradient(var(--color-overlay-pressed),var(--color-overlay-pressed))]"
    >
      {{ title }}
      <AppIcon
        name="expand_more"
        :size="20"
        class="shrink-0 text-secondary transition-transform duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none group-data-[state=open]:rotate-180"
      />
    </CollapsibleTrigger>
    <CollapsibleContent
      class="overflow-hidden data-[state=closed]:animate-[collapsible-up_200ms_var(--ease-emphasized)] data-[state=open]:animate-[collapsible-down_200ms_var(--ease-emphasized)]"
    >
      <div class="pb-3 pt-1 text-sm text-secondary">
        <slot />
      </div>
    </CollapsibleContent>
  </CollapsibleRoot>
</template>
