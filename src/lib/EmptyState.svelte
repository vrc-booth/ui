<script lang="ts">
  import type { EmptyStateProps } from './types.js';

  let {
    tone = 'empty',
    title,
    description,
    icon: Icon,
    details,
    children,
    tertiary,
  }: EmptyStateProps = $props();
</script>

<div
  class="flex flex-col items-center gap-2 rounded-xl border border-neutral-200 px-5 py-10 text-center sm:py-14 dark:border-neutral-800"
  class:border-dashed={tone === 'empty'}
  class:border-solid={tone === 'error'}
>
  {#if Icon}
    <Icon
      class={tone === 'error'
        ? 'size-8 text-red-500'
        : 'size-8 text-neutral-300 dark:text-neutral-700'}
      aria-hidden="true"
    />
  {/if}
  <p class="text-base font-semibold text-neutral-900 dark:text-white">
    {title}
  </p>
  {#if description}
    <p class="max-w-md text-sm text-neutral-600 dark:text-neutral-400">
      {description}
    </p>
  {/if}
  {#if details}
    <div class="mt-2 w-full">{@render details()}</div>
  {/if}
  {#if children}
    <div
      class="mt-2 flex w-full max-w-xs flex-col gap-2 *:justify-center *:text-center sm:w-auto sm:max-w-full sm:flex-row sm:justify-center"
    >
      {@render children()}
    </div>
  {/if}
  {#if tertiary}
    <div class="flex justify-center">{@render tertiary()}</div>
  {/if}
</div>
