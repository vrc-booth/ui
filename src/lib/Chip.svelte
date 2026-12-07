<script lang="ts">
  import { IconX } from '@tabler/icons-svelte';
  import type { ChipProps } from './types.js';

  let {
    variant,
    surface = 'default',
    disabled = false,
    type = 'button',
    class: className = '',
    children,
    ...rest
  }: ChipProps = $props();

  const looks = {
    filter:
      'rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600 transition-colors hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700 aria-[current=true]:bg-(--color-brand) aria-[current=true]:text-white aria-[current=true]:hover:bg-(--color-brand) aria-[pressed=true]:bg-(--color-brand) aria-[pressed=true]:text-white aria-[pressed=true]:hover:bg-(--color-brand-deep)',
    active:
      'inline-flex items-center gap-1 rounded-full bg-(--color-brand) py-1 pr-2 pl-2.5 text-xs text-white transition-colors hover:bg-(--color-brand-deep)',
    tag: 'inline-flex items-center rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-(--color-brand) hover:text-(--color-brand) dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-(--color-brand-light) dark:hover:text-(--color-brand-light)',
    subject:
      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:text-(--color-brand) dark:bg-neutral-800 dark:text-neutral-300 dark:hover:text-(--color-brand-light)',
  };

  const subjectSurfaces = {
    default: 'bg-neutral-100',
    tile: 'bg-white',
  };

  const look = $derived(
    disabled
      ? `${looks[variant]
          .split(' ')
          .filter((token) => !token.includes('hover:'))
          .join(' ')} opacity-50`
      : looks[variant],
  );

  const classes = $derived(
    `${look} ${variant === 'subject' ? subjectSurfaces[surface] : ''} ${className}`,
  );
</script>

{#snippet content()}
  {@render children()}{#if variant === 'active'}<IconX
      class="size-3.5 shrink-0"
    />{/if}
{/snippet}

{#if rest.href !== undefined}
  <a {...rest} class={classes}>{@render content()}</a>
{:else}
  <button {...rest} {type} {disabled} class={classes}
    >{@render content()}</button
  >
{/if}
