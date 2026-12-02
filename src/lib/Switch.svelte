<script lang="ts">
  import type { SwitchProps } from './types.js';

  let {
    checked,
    onCheckedChange,
    disabled = false,
    class: className = '',
    children,
  }: SwitchProps = $props();
</script>

<button
  type="button"
  role="switch"
  aria-checked={checked}
  {disabled}
  onclick={() => onCheckedChange?.(!checked)}
  class="flex min-h-11 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-brand) disabled:opacity-50 dark:focus-visible:outline-(--color-brand-light) {className}"
>
  {@render children()}
  <span
    aria-hidden="true"
    class="relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors {checked
      ? 'bg-(--color-brand)'
      : 'bg-neutral-300 dark:bg-neutral-600'}"
  >
    <span
      class="absolute left-0.5 size-3 rounded-full bg-white transition-transform {checked
        ? 'translate-x-3'
        : ''}"
    ></span>
  </span>
</button>
