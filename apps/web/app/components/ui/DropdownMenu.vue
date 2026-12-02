<script setup lang="ts">
import {
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

export interface DropdownMenuItemDef {
  label: string;
  /** Lucide icon name. */
  icon?: string;
  danger?: boolean;
  disabled?: boolean;
}

/**
 * Astryx menu on a trigger slot: popover surface, hairline border, 12px
 * corners, medium shadow, overlay highlight on items, optional section label + dividers.
 */
const props = defineProps<{
  items: DropdownMenuItemDef[];
  label?: string;
  class?: HTMLAttributes['class'];
}>();
const emit = defineEmits<{ select: [item: DropdownMenuItemDef] }>();

// No options object: newer vue-tsc overloads reject `{ default: undefined }`
// and a bare defineModel is exactly "optional, no default".
const open = defineModel<boolean>('open');
</script>

<template>
  <DropdownMenuRoot v-model:open="open">
    <DropdownMenuTrigger as-child><slot /></DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent
        align="start"
        :side-offset="6"
        :class="
          cn(
            'z-50 min-w-48 rounded-lg border border-border bg-popover p-1.5 shadow-md',
            props.class,
          )
        "
      >
        <DropdownMenuLabel v-if="label" class="px-3 pb-1 pt-1.5 text-xs font-medium text-secondary">
          {{ label }}
        </DropdownMenuLabel>
        <DropdownMenuItem
          v-for="item in items"
          :key="item.label"
          :disabled="item.disabled"
          class="flex cursor-pointer select-none items-center gap-2.5 rounded-md px-3 py-2 text-sm outline-none transition-[background-color,color,transform,opacity] duration-(--duration-fast) ease-(--ease-standard) motion-reduce:transition-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-[linear-gradient(var(--color-overlay-hover),var(--color-overlay-hover))] data-[highlighted]:outline-2 data-[highlighted]:-outline-offset-2 data-[highlighted]:outline-(--color-accent)"
          :class="item.danger ? 'text-error data-[highlighted]:bg-error-muted' : 'text-primary'"
          @select="emit('select', item)"
        >
          <AppIcon v-if="item.icon" :name="item.icon" :size="18" />
          {{ item.label }}
        </DropdownMenuItem>
        <DropdownMenuSeparator v-if="$slots.footer" class="my-1 h-px bg-border" />
        <slot name="footer" />
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>
