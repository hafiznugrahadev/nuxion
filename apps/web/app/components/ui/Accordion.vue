<script setup lang="ts">
import {
  AccordionRoot,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
} from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

export interface AccordionItemDef {
  value: string;
  title: string;
  /** Plain-text body; use the `#body-{value}` slot for rich content. */
  content?: string;
}

/**
 * Astryx expandable list: bordered cards (12px) that expand in place; the
 * chevron rotates 180 degrees.
 */
const props = withDefaults(
  defineProps<{
    items: AccordionItemDef[];
    type?: 'single' | 'multiple';
    class?: HTMLAttributes['class'];
  }>(),
  { type: 'single' },
);
</script>

<template>
  <AccordionRoot :type="type" :class="cn('space-y-2', props.class)">
    <AccordionItem
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      class="overflow-hidden rounded-lg border border-border bg-card"
    >
      <AccordionHeader class="flex">
        <AccordionTrigger
          class="group flex flex-1 items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--color-accent) focus-visible:-outline-offset-2 transition-[background-color,color,transform,opacity] duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none hover:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] active:bg-[linear-gradient(var(--color-overlay-pressed),var(--color-overlay-pressed))]"
        >
          {{ item.title }}
          <AppIcon
            name="expand_more"
            :size="20"
            class="shrink-0 text-secondary transition-transform duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none group-data-[state=open]:rotate-180"
          />
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent
        class="overflow-hidden text-sm text-secondary data-[state=closed]:animate-[accordion-up_200ms_ease-emphasized] data-[state=open]:animate-[accordion-down_200ms_ease-emphasized]"
      >
        <div class="border-t border-border px-4 py-3.5">
          <slot :name="`body-${item.value}`" :item="item">{{ item.content }}</slot>
        </div>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
