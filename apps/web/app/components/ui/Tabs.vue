<script setup lang="ts">
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

export interface TabDef {
  value: string;
  label: string;
  /** Lucide icon name (optional). */
  icon?: string;
}

/**
 * Astryx tabs: top row with a 2px accent indicator under the active tab. Panel content per tab comes from the `#tab-{value}` slots.
 */
const props = defineProps<{
  tabs: TabDef[];
  class?: HTMLAttributes['class'];
}>();

const model = defineModel<string>('modelValue');
</script>

<template>
  <TabsRoot v-model="model" :class="cn('flex flex-col gap-4', props.class)">
    <TabsList class="flex gap-1 border-b border-border">
      <TabsTrigger
        v-for="tab in tabs"
        :key="tab.value"
        :value="tab.value"
        class="-mb-px inline-flex items-center gap-2 whitespace-nowrap rounded-t-md border-b-2 border-transparent px-3 py-2 text-sm font-medium text-secondary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--color-accent) transition-[background-color,color,transform,opacity] duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none hover:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] active:bg-[linear-gradient(var(--color-overlay-pressed),var(--color-overlay-pressed))] data-[state=active]:border-accent data-[state=active]:text-primary"
      >
        <AppIcon v-if="tab.icon" :name="tab.icon" :size="18" />
        {{ tab.label }}
      </TabsTrigger>
    </TabsList>
    <TabsContent
      v-for="tab in tabs"
      :key="tab.value"
      :value="tab.value"
      class="text-sm text-primary outline-none"
    >
      <slot :name="`tab-${tab.value}`" />
    </TabsContent>
  </TabsRoot>
</template>
