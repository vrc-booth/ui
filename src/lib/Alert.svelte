<script lang="ts">
  import {
    IconAlertCircle,
    IconCircleCheck,
    IconX,
  } from '@tabler/icons-svelte';
  import type { AlertProps } from './types.js';

  let {
    tone = 'neutral',
    variant = 'inline',
    title,
    role,
    dismissLabel,
    ondismiss,
    action,
    children,
    class: className = '',
  }: AlertProps = $props();

  const shapes = {
    inline: 'rounded-lg px-3 py-2',
    box: 'rounded-xl p-4',
  };

  const surfaces = {
    inline: {
      neutral:
        'bg-neutral-100 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300',
      warning:
        'bg-amber-50 text-sm text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
      success:
        'bg-green-50 text-sm text-green-800 dark:bg-green-950/40 dark:text-green-300',
      error:
        'border border-red-200 text-sm text-neutral-700 dark:border-red-900/60 dark:text-neutral-300',
    },
    box: {
      neutral:
        'border border-neutral-200 text-sm text-neutral-700 dark:border-neutral-800 dark:text-neutral-300',
      warning:
        'border border-amber-300 bg-amber-50 text-sm text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200',
      success:
        'border border-green-300 bg-green-50 text-sm text-green-800 dark:border-green-700/60 dark:bg-green-950/40 dark:text-green-200',
      error:
        'border border-red-200 text-sm text-neutral-700 dark:border-red-900/60 dark:text-neutral-300',
    },
  };

  const titleColors = {
    neutral: 'text-neutral-900 dark:text-white',
    warning: '',
    success: '',
    error: 'text-neutral-900 dark:text-white',
  };

  const icons = {
    neutral: undefined,
    warning: undefined,
    success: {
      icon: IconCircleCheck,
      color: 'text-green-700 dark:text-green-400',
    },
    error: { icon: IconAlertCircle, color: 'text-red-500' },
  };

  const dismissColors = {
    neutral:
      'text-neutral-500 hover:bg-neutral-200 dark:text-neutral-400 dark:hover:bg-neutral-700',
    warning:
      'text-amber-700 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/50',
    success:
      'text-green-700 hover:bg-green-100 dark:text-green-300 dark:hover:bg-green-900/50',
    error:
      'text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800',
  };

  const marker = $derived(icons[tone]);
  const bodyIndent = $derived(
    marker === undefined ? '' : variant === 'box' ? 'pl-7' : 'pl-6',
  );
</script>

<div {role} class="{shapes[variant]} {surfaces[variant][tone]} {className}">
  <div class="flex items-start {variant === 'box' ? 'gap-3' : 'gap-2'}">
    {#if marker}
      <marker.icon
        aria-hidden="true"
        class="mt-0.5 size-4 shrink-0 {marker.color}"
      />
    {/if}
    <div class="min-w-0 flex-1">
      {#if title}
        <p class="font-medium {titleColors[tone]}">{title}</p>
      {:else}
        {@render children()}
      {/if}
    </div>
    {#if action && variant === 'inline'}
      <div class="shrink-0">{@render action()}</div>
    {/if}
    {#if ondismiss}
      <button
        type="button"
        aria-label={dismissLabel}
        onclick={ondismiss}
        class="-m-2 inline-flex size-11 shrink-0 items-center justify-center rounded-lg transition-colors md:size-8 {dismissColors[
          tone
        ]}"
      >
        <IconX class="size-4" />
      </button>
    {/if}
  </div>
  {#if title}
    <div class="mt-2 {bodyIndent}">{@render children()}</div>
  {/if}
  {#if action && variant === 'box'}
    <div class="mt-3 flex flex-col gap-2 sm:flex-row {bodyIndent}">
      {@render action()}
    </div>
  {/if}
</div>
