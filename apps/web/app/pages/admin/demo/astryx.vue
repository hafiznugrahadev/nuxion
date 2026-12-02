<script setup lang="ts">
import { useBranding } from '~/composables/useBranding';

/*
 * Astryx foundation showcase for the Nuxt app. Astryx components are React +
 * StyleX, so this page shows the layer Vue does consume: the neutral theme's
 * system tokens through the Tailwind bridge utilities. Every swatch is a real
 * utility class, so the page follows light/dark exactly like the rest of the
 * app. components/ui/* builds on these same tokens (see the Components demo).
 */
definePageMeta({ layout: 'admin', middleware: ['auth'] });
const branding = useBranding();
const { t } = useI18n();
useHead({ title: () => `${t('astryxDemo.title')} · ${branding.value.appName}` });

const surfaces = [
  { name: 'bg-body', cls: 'bg-body text-primary border border-border' },
  { name: 'bg-surface', cls: 'bg-surface text-primary border border-border' },
  { name: 'bg-muted', cls: 'bg-muted text-primary' },
  { name: 'bg-accent-muted', cls: 'bg-accent-muted text-primary' },
  { name: 'bg-accent-bg', cls: 'bg-accent-bg text-on-accent' },
  { name: 'bg-inverted', cls: 'bg-inverted text-on-accent' },
];

const status = [
  { name: 'success', fill: 'bg-success text-on-success', soft: 'bg-success-muted text-primary' },
  {
    name: 'warning',
    fill: 'bg-warning text-warning-foreground',
    soft: 'bg-warning-muted text-primary',
  },
  { name: 'error', fill: 'bg-error text-on-error', soft: 'bg-error-muted text-primary' },
];

const text = [
  { name: 'text-primary', cls: 'text-primary' },
  { name: 'text-secondary', cls: 'text-secondary' },
  { name: 'text-disabled', cls: 'text-disabled' },
];

const radii = [
  { name: 'rounded-sm', token: '--radius-inner', cls: 'rounded-sm' },
  { name: 'rounded-md', token: '--radius-element', cls: 'rounded-md' },
  { name: 'rounded-lg', token: '--radius-container', cls: 'rounded-lg' },
  { name: 'rounded-xl', token: '--radius-page', cls: 'rounded-xl' },
];

const shadows = [
  { name: 'shadow-sm', cls: 'shadow-sm' },
  { name: 'shadow-md', cls: 'shadow-md' },
  { name: 'shadow-lg', cls: 'shadow-lg' },
];

const typeSteps = ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl'];
</script>

<template>
  <div class="space-y-6">
    <PageHeading
      :title="$t('astryxDemo.title')"
      :subtitle="$t('astryxDemo.subtitle')"
      :breadcrumbs="[
        { label: $t('nav.dashboard'), to: '/admin/dashboard' },
        { label: $t('astryxDemo.title') },
      ]"
    />

    <section class="rounded-lg border border-border bg-surface p-5">
      <h2 class="text-sm font-semibold text-primary">{{ $t('astryxDemo.surfaces') }}</h2>
      <p class="mt-1 text-sm text-secondary">{{ $t('astryxDemo.surfacesHint') }}</p>
      <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div
          v-for="s in surfaces"
          :key="s.name"
          :class="['flex h-20 items-end rounded-md p-3 font-mono text-xs', s.cls]"
        >
          {{ s.name }}
        </div>
      </div>
    </section>

    <section class="rounded-lg border border-border bg-surface p-5">
      <h2 class="text-sm font-semibold text-primary">{{ $t('astryxDemo.status') }}</h2>
      <div class="mt-4 grid gap-3 sm:grid-cols-3">
        <div v-for="s in status" :key="s.name" class="space-y-2">
          <div :class="['rounded-md px-3 py-2 font-mono text-xs', s.fill]">bg-{{ s.name }}</div>
          <div :class="['rounded-md px-3 py-2 font-mono text-xs', s.soft]">
            bg-{{ s.name }}-muted
          </div>
        </div>
      </div>
    </section>

    <section class="grid gap-6 lg:grid-cols-2">
      <div class="rounded-lg border border-border bg-surface p-5">
        <h2 class="text-sm font-semibold text-primary">{{ $t('astryxDemo.type') }}</h2>
        <p class="mt-1 text-sm text-secondary">{{ $t('astryxDemo.typeHint') }}</p>
        <ul class="mt-4 space-y-2">
          <li v-for="step in typeSteps" :key="step" class="flex items-baseline gap-4">
            <span class="w-20 shrink-0 font-mono text-xs text-secondary">{{ step }}</span>
            <span :class="[step, 'text-primary']">{{ $t('astryxDemo.sample') }}</span>
          </li>
        </ul>
        <ul class="mt-4 space-y-1 border-t border-border pt-4">
          <li v-for="tx in text" :key="tx.name" :class="['text-sm', tx.cls]">{{ tx.name }}</li>
        </ul>
      </div>

      <div class="rounded-lg border border-border bg-surface p-5">
        <h2 class="text-sm font-semibold text-primary">{{ $t('astryxDemo.shape') }}</h2>
        <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div v-for="r in radii" :key="r.name" class="space-y-2">
            <div :class="['h-16 border border-border-strong bg-muted', r.cls]" />
            <p class="font-mono text-xs text-primary">{{ r.name }}</p>
            <p class="font-mono text-xs text-secondary">{{ r.token }}</p>
          </div>
        </div>
        <h2 class="mt-6 text-sm font-semibold text-primary">{{ $t('astryxDemo.elevation') }}</h2>
        <div class="mt-4 grid grid-cols-3 gap-4">
          <div
            v-for="s in shadows"
            :key="s.name"
            :class="['flex h-16 items-center justify-center rounded-md bg-card', s.cls]"
          >
            <span class="font-mono text-xs text-primary">{{ s.name }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
