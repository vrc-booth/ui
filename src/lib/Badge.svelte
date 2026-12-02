<script lang="ts">
  import type { BadgeProps } from './types.js';

  let props: BadgeProps = $props();
  const {
    variant: _variant,
    tone: _tone,
    surface: _surface,
    class: _class,
    children: _children,
    ...attributes
  } = $derived(props);

  const looks = {
    count:
      'rounded-full bg-neutral-100 px-2.5 py-1 align-middle text-xs font-semibold text-neutral-600 tabular-nums dark:bg-neutral-800 dark:text-neutral-300',
    info: 'rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-semibold text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200',
    sale: 'rounded-full bg-(--color-brand) px-2 py-0.5 text-xs font-bold text-white',
    lang: 'rounded border border-neutral-200 px-1.5 py-px text-[0.6875rem] font-semibold tracking-wide text-neutral-500 uppercase dark:border-neutral-700 dark:text-neutral-400',
    brand:
      'rounded-full bg-(--color-brand)/10 px-2 py-0.5 text-xs font-semibold text-(--color-brand-deep) dark:bg-(--color-brand-light)/15 dark:text-(--color-brand-light)',
    dot: 'size-2 rounded-full bg-(--color-brand)',
  };

  const tones = {
    default: {
      red: 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300',
      amber:
        'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
      green:
        'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300',
    },
    image: {
      red: 'bg-red-100 text-red-700',
      amber: 'bg-amber-100 text-amber-800',
      green: 'bg-green-100 text-green-700',
    },
  };

  const look = $derived(
    props.variant === 'status'
      ? `rounded-full px-2 py-0.5 text-xs font-semibold ${tones[props.surface ?? 'default'][props.tone]}`
      : looks[props.variant],
  );
</script>

{#if props.variant === 'dot'}
  <span {...attributes} aria-hidden="true" class="{look} {props.class ?? ''}"
  ></span>
{:else}
  <span {...attributes} class="{look} {props.class ?? ''}"
    >{@render props.children()}</span
  >
{/if}
