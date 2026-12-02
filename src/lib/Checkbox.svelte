<script lang="ts">
  import type { CheckboxProps } from './types.js';

  let {
    checked = $bindable(false),
    onchange,
    disabled = false,
    description,
    placement = 'start',
    class: className = '',
    children,
    ...rest
  }: CheckboxProps = $props();

  const uid = $props.id();
  const labelId = `${uid}-label`;
  const descriptionId = `${uid}-description`;

  const labelledBy = $derived(
    rest['aria-labelledby'] ??
      (rest['aria-label'] !== undefined || description === undefined
        ? undefined
        : labelId),
  );
  const describedBy = $derived(
    [
      rest['aria-describedby'],
      description === undefined ? undefined : descriptionId,
    ]
      .filter(Boolean)
      .join(' ') || undefined,
  );

  const layout = $derived(
    [
      'flex min-h-11 text-sm',
      placement === 'end' ? 'justify-between gap-3' : 'gap-2',
      description === undefined ? 'items-center' : 'items-start py-1',
      disabled ? 'opacity-50' : 'cursor-pointer',
      className,
    ].join(' '),
  );
</script>

{#snippet box()}
  <input
    {...rest}
    type="checkbox"
    bind:checked
    {disabled}
    aria-labelledby={labelledBy}
    aria-describedby={describedBy}
    onchange={() => onchange?.(checked)}
    class="size-4 shrink-0 accent-(--color-brand) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-brand) dark:focus-visible:outline-(--color-brand-light) {description ===
    undefined
      ? ''
      : 'mt-0.5'}"
  />
{/snippet}

<label class={layout}>
  {#if placement === 'start'}{@render box()}{/if}
  <span class="min-w-0">
    <span id={labelId}>{@render children()}</span>
    {#if description !== undefined}
      <span
        id={descriptionId}
        class="block text-xs text-neutral-500 dark:text-neutral-400"
        >{description}</span
      >
    {/if}
  </span>
  {#if placement === 'end'}{@render box()}{/if}
</label>
