<script lang="ts">
  import { untrack } from 'svelte';
  import SelectMenu from '../lib/SelectMenu.svelte';

  type Props = {
    value?: string;
    disabled?: boolean;
    placeholder?: string;
    onSelect?: (value: string) => void;
  };

  let {
    value = '',
    disabled = false,
    placeholder,
    onSelect = () => {},
  }: Props = $props();

  let isDisabled = $state(untrack(() => disabled));

  const options = [
    { value: 'new', label: '최신순' },
    { value: 'price', label: '가격순' },
  ];
</script>

<SelectMenu
  {options}
  {value}
  {onSelect}
  ariaLabel="정렬"
  disabled={isDisabled}
  {placeholder}
/>
<button
  type="button"
  data-toggle-disabled
  onclick={() => (isDisabled = !isDisabled)}>Toggle</button
>
