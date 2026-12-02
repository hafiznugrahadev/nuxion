<script setup lang="ts">
import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

/**
 * Astryx notice (banner-like): muted status container + readable ink, one icon,
 * title and optional description.
 */
const alertVariants = cva(
  'relative flex w-full gap-3 rounded-lg p-4 text-sm [&>span]:mt-0.5 [&>span]:shrink-0',
  {
    variants: {
      variant: {
        // Muted status fill with primary ink keeps AA contrast in both themes.
        info: 'border border-border bg-muted text-primary',
        success: 'border border-success bg-success-muted text-primary',
        warning: 'border border-warning bg-warning-muted text-primary',
        error: 'border border-error bg-error-muted text-primary',
      },
    },
    defaultVariants: { variant: 'info' },
  },
);

type AlertVariants = VariantProps<typeof alertVariants>;
const props = withDefaults(
  defineProps<{
    variant?: AlertVariants['variant'];
    /** Lucide icon name; sensible default per variant. */
    icon?: string;
    class?: HTMLAttributes['class'];
  }>(),
  { variant: 'info' },
);

const DEFAULT_ICON: Record<string, string> = {
  info: 'info',
  success: 'check_circle',
  warning: 'warning',
  error: 'cancel',
};
</script>

<template>
  <div role="alert" :class="cn(alertVariants({ variant }), props.class)">
    <AppIcon :name="icon ?? DEFAULT_ICON[variant ?? 'info'] ?? 'info'" :size="20" />
    <div class="flex-1 space-y-0.5">
      <p class="font-medium"><slot /></p>
      <p v-if="$slots.description" class="text-xs opacity-90">
        <slot name="description" />
      </p>
    </div>
  </div>
</template>
