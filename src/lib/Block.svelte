<script lang="ts">
  import type { BlockProps } from './types.js';

  let {
    variant,
    pressable = false,
    padding,
    as,
    class: className = '',
    children,
    ...rest
  }: BlockProps = $props();

  const looks = {
    card: 'rounded-2xl bg-neutral-50 dark:bg-neutral-900/60',
    'card-pressable':
      'rounded-2xl bg-neutral-50 transition-colors hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800',
    tile: 'rounded-xl bg-neutral-100 dark:bg-neutral-900',
    'tile-pressable':
      'rounded-xl bg-neutral-100 transition-colors hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800',
    notice: 'rounded-xl bg-neutral-50 dark:bg-neutral-900/60',
    outline: 'rounded-xl border border-neutral-200 dark:border-neutral-800',
  };

  const defaultPaddings = {
    card: 'p-4',
    'card-pressable': '',
    tile: 'p-4',
    'tile-pressable': 'p-4',
    notice: 'px-4 py-3',
    outline: 'p-5',
  };

  const paddings = { none: '', sm: 'p-2', md: 'p-4', lg: 'p-5' };

  const key = $derived(
    pressable && (variant === 'card' || variant === 'tile')
      ? (`${variant}-pressable` as const)
      : variant,
  );
  const tag = $derived(as ?? (rest.href === undefined ? 'div' : 'a'));
</script>

<svelte:element
  this={tag}
  {...rest}
  class="{looks[key]} {padding === undefined
    ? defaultPaddings[key]
    : paddings[padding]} {className}"
>
  {@render children()}
</svelte:element>
