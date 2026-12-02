<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

/**
 * Astryx skeleton: placeholder block on the skeleton token with a pulse. Size/shape come from the class you pass.
 */
const props = defineProps<{ class?: HTMLAttributes['class'] }>();
</script>

<template>
  <div
    :class="cn('animate-pulse rounded-md bg-skeleton motion-reduce:animate-none', props.class)"
  />
</template>
