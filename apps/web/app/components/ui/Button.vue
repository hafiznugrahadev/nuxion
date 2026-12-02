<script setup lang="ts">
import { Primitive } from 'reka-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '~/lib/utils';

const buttonVariants = cva(
  // Astryx button: hover/pressed overlays are translucent gradients layered
  // over the fill; focus is the accent outline offset 3px. `relative` keeps
  // call-site pseudo-elements (.touch-target) and badges anchored here.
  'relative focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--color-accent) inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 text-sm font-medium transition-[background-color,color,transform,opacity] duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none active:scale-[0.98] motion-reduce:transform-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'hover:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] active:bg-[linear-gradient(var(--color-overlay-pressed),var(--color-overlay-pressed))] bg-accent-bg text-on-accent',
        destructive:
          'hover:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] active:bg-[linear-gradient(var(--color-overlay-pressed),var(--color-overlay-pressed))] bg-error text-on-error focus-visible:outline-(--color-error)',
        outline:
          'hover:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] active:bg-[linear-gradient(var(--color-overlay-pressed),var(--color-overlay-pressed))] border border-border-strong bg-transparent text-primary',
        secondary:
          'hover:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] active:bg-[linear-gradient(var(--color-overlay-pressed),var(--color-overlay-pressed))] bg-neutral text-primary',
        ghost:
          'hover:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] active:bg-[linear-gradient(var(--color-overlay-pressed),var(--color-overlay-pressed))] bg-transparent text-primary',
        link: 'px-0 text-accent underline-offset-4 hover:underline active:scale-100',
      },
      size: {
        default: 'h-(--size-element-md)',
        sm: 'h-(--size-element-sm)',
        lg: 'h-(--size-element-lg)',
        icon: 'size-(--size-element-md) px-0',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

type ButtonVariants = VariantProps<typeof buttonVariants>;

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariants['variant'];
    size?: ButtonVariants['size'];
    as?: string;
    class?: string;
  }>(),
  { as: 'button' },
);
</script>

<template>
  <Primitive :as="as" :class="cn(buttonVariants({ variant, size }), props.class)">
    <slot />
  </Primitive>
</template>
