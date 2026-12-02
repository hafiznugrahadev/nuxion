/**
 * Resolved design tokens for ApexCharts.
 *
 * Charts take colors as JS config, so they can't consume Tailwind classes and
 * would otherwise drift from the design system. The Astryx tokens are
 * light-dark() pairs, and an unregistered custom property's computed value is
 * the raw token text ("light-dark(#000, #fff)"), which ApexCharts cannot
 * parse. Colors are therefore resolved through a probe element's computed
 * `color`, which applies the active color-scheme (driven by [data-theme] on
 * <html>) and yields a plain rgb() string.
 *
 * Fallbacks are the neutral theme's light values, used during SSR where there
 * is no computed style to read; the client re-evaluates on mount and on theme
 * change.
 */
export function useChartTokens() {
  const { theme, isDark } = useTheme();

  function readColor(name: string, fallback: string): string {
    if (!import.meta.client) return fallback;
    const probe = document.createElement('span');
    probe.style.color = `var(${name})`;
    probe.style.display = 'none';
    document.body.appendChild(probe);
    const value = getComputedStyle(probe).color.trim();
    probe.remove();
    return value || fallback;
  }

  function readValue(name: string, fallback: string): string {
    if (!import.meta.client) return fallback;
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  }

  const tokens = computed(() => {
    // Depend on theme so the same var name is re-read after a light/dark flip.
    void theme.value;
    return {
      brand: readColor('--color-accent', '#000000'),
      grid: readColor('--color-border', '#e5e5e5'),
      label: readColor('--color-text-secondary', '#5e5e5e'),
      strong: readColor('--color-text-primary', '#000000'),
      track: readColor('--color-background-muted', '#f5f5f5'),
      font: readValue('--font-family-body', 'Figtree, sans-serif'),
    };
  });

  return { tokens, isDark };
}
