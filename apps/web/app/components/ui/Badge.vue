<script setup lang="ts">
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '~/lib/utils';

const badgeVariants = cva(
  'inline-flex h-5 max-w-full min-w-0 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-2 text-xs font-medium',
  {
    variants: {
      variant: {
        // Astryx badge: semantic variants are solid fill + on-color pairs.
        default: 'border-transparent bg-accent-bg text-on-accent',
        secondary: 'border-transparent bg-neutral text-primary',
        destructive: 'border-transparent bg-error text-on-error',
        outline: 'border-border-strong text-primary',
        muted: 'border-transparent bg-muted text-secondary',
        success: 'border-transparent bg-success text-on-success',
        warning: 'border-transparent bg-warning text-warning-foreground',
        info: 'border-transparent bg-info text-info-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

type BadgeVariants = VariantProps<typeof badgeVariants>;
const props = defineProps<{ variant?: BadgeVariants['variant']; class?: string }>();
</script>

<template>
  <span :class="cn(badgeVariants({ variant }), props.class)"><slot /></span>
</template>
