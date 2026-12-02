<script lang="ts">
  import { IconAlertCircle } from '@tabler/icons-svelte';
  import type { FormFieldProps } from './types.js';

  let {
    label,
    forId,
    help,
    helpId,
    error,
    errorId,
    counter,
    required = false,
    class: className = '',
    children,
  }: FormFieldProps = $props();

  const over = $derived(counter !== undefined && counter.current > counter.max);
</script>

{#snippet labelText()}
  {label}{#if required}<span
      aria-hidden="true"
      class="ml-0.5 text-red-600 dark:text-red-400">*</span
    >{/if}
{/snippet}

<div class="flex flex-col gap-1 text-sm {className}">
  {#if forId}
    <label for={forId}>{@render labelText()}</label>
  {:else}
    <div>{@render labelText()}</div>
  {/if}
  {@render children()}
  {#if help || error || counter}
    <div class="flex items-start justify-between gap-2 text-xs">
      <div class="flex min-w-0 flex-col gap-0.5">
        {#if error}
          <p
            id={errorId}
            class="flex items-center gap-1 text-neutral-700 dark:text-neutral-300"
          >
            <IconAlertCircle
              aria-hidden="true"
              class="size-3.5 shrink-0 text-red-500"
            />
            {error}
          </p>
        {/if}
        {#if help}
          <p id={helpId} class="text-neutral-500 dark:text-neutral-400">
            {help}
          </p>
        {/if}
      </div>
      {#if counter}
        <span
          id={counter.id}
          class="shrink-0 tabular-nums {over
            ? 'text-red-600 dark:text-red-400'
            : 'text-neutral-500 dark:text-neutral-400'}"
        >
          {#if counter.label}<span class="sr-only">{counter.label}</span>{/if}
          {counter.current} / {counter.max}
        </span>
      {/if}
    </div>
  {/if}
</div>
