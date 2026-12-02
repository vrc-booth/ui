<script lang="ts">
  import { IconAlertCircle } from '@tabler/icons-svelte';
  import Button from './Button.svelte';
  import EmptyState from './EmptyState.svelte';
  import type { LoadErrorProps } from './types.js';

  let {
    labels,
    pending,
    onretry,
    variant = 'inline',
    surface = 'page',
  }: LoadErrorProps = $props();
</script>

{#if variant === 'block'}
  <EmptyState tone="error" icon={IconAlertCircle} title={labels.message}>
    <Button type="button" {surface} {pending} onclick={onretry}
      >{labels.retry}</Button
    >
  </EmptyState>
{:else}
  <div
    class="mb-3 flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"
    role="alert"
  >
    <IconAlertCircle class="size-4 shrink-0 text-red-500" aria-hidden="true" />
    <span>{labels.message}</span>
    <Button type="button" size="small" {surface} {pending} onclick={onretry}
      >{labels.retry}</Button
    >
  </div>
{/if}
