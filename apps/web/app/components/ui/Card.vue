<script setup lang="ts">
import { cn } from '~/lib/utils';
const props = defineProps<{ class?: string }>();
</script>

<template>
  <!-- Astryx card: 12px corners, hairline border, no shadow. -->
  <div :class="cn('rounded-lg border border-border bg-card text-primary', props.class)">
    <slot />
  </div>
</template>
