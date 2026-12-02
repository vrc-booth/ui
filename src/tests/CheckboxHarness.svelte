<script lang="ts">
  import Checkbox from '../lib/Checkbox.svelte';

  type Props = {
    disabled?: boolean;
    description?: string;
    placement?: 'start' | 'end';
    onchange?: (checked: boolean) => void;
    ariaLabel?: string;
    ariaDescribedby?: string;
  };

  let {
    disabled,
    description,
    placement,
    onchange,
    ariaLabel,
    ariaDescribedby,
  }: Props = $props();
  let checked = $state(false);
</script>

<Checkbox
  bind:checked
  {disabled}
  {description}
  {placement}
  {onchange}
  aria-label={ariaLabel}
  aria-describedby={ariaDescribedby}
  name="anonymous"
  value="yes"
>
  Write anonymously
</Checkbox>
<output>{checked}</output>
