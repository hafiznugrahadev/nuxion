<script setup lang="ts">
export interface Crumb {
  label: string;
  to?: string;
}

/** Reusable, accessible breadcrumb trail. The last item is marked as current. */
const props = defineProps<{ items: Crumb[]; class?: string }>();
</script>

<template>
  <nav aria-label="Breadcrumb" :class="props.class">
    <ol class="flex items-center gap-1.5 text-sm">
      <li v-for="(item, i) in items" :key="i" class="flex items-center gap-1.5">
        <NuxtLink
          v-if="item.to && i < items.length - 1"
          :to="item.to"
          class="rounded-sm text-secondary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--color-accent) transition-[background-color,color,transform,opacity] duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none hover:text-primary"
        >
          {{ item.label }}
        </NuxtLink>
        <span
          v-else
          class="text-primary"
          :aria-current="i === items.length - 1 ? 'page' : undefined"
        >
          {{ item.label }}
        </span>
        <AppIcon
          v-if="i < items.length - 1"
          name="chevron_right"
          :size="16"
          class="shrink-0 text-secondary"
        />
      </li>
    </ol>
  </nav>
</template>
