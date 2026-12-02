<script setup lang="ts">
import {
  DialogRoot,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

/**
 * Astryx side sheet: slides in from `side` (default right), only the inner
 * edge rounded, surface fill, overlay scrim. Control with
 * `v-model:open`.
 */
const props = withDefaults(
  defineProps<{
    title: string;
    description?: string;
    side?: 'right' | 'left';
    class?: HTMLAttributes['class'];
  }>(),
  { side: 'right' },
);

const open = defineModel<boolean>('open', { default: false });
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogPortal>
      <DialogOverlay class="fixed inset-0 z-50 bg-overlay" />
      <DialogContent
        :class="
          cn(
            'fixed inset-y-0 z-50 flex w-[calc(100%-3rem)] max-w-sm flex-col bg-surface shadow-lg focus:outline-none',
            side === 'right'
              ? 'right-0 rounded-l-xl data-[state=open]:animate-[slide-in-right_250ms_cubic-bezier(0.05,0.7,0.1,1)]'
              : 'left-0 rounded-r-xl data-[state=open]:animate-[slide-in-left_250ms_cubic-bezier(0.05,0.7,0.1,1)]',
            props.class,
          )
        "
      >
        <div class="mb-5 flex items-start justify-between gap-4 border-b border-border p-5">
          <div class="space-y-1">
            <DialogTitle class="text-base font-semibold text-primary">{{ title }}</DialogTitle>
            <DialogDescription v-if="description" class="text-sm text-secondary">
              {{ description }}
            </DialogDescription>
          </div>
          <DialogClose
            class="touch-target relative rounded-md p-2 text-secondary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--color-accent) transition-[background-color,color,transform,opacity] duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none hover:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] active:bg-[linear-gradient(var(--color-overlay-pressed),var(--color-overlay-pressed))] hover:text-primary"
            aria-label="Close"
          >
            <AppIcon name="close" :size="20" />
          </DialogClose>
        </div>
        <div class="flex-1 overflow-y-auto overscroll-contain p-5 text-sm text-primary">
          <slot />
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
