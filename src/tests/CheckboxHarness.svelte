<script lang="ts">
  import Checkbox from '../lib/Checkbox.svelte';

  type Props = {
    disabled?: boolean;
    description?: string;
    placement?: 'start' | 'end';
    onchange?: (checked: boolean) => void;
  };

  let { disabled, description, placement, onchange }: Props = $props();
  let checked = $state(false);
</script>

<Checkbox
  bind:checked
  {disabled}
  {description}
  {placement}
  {onchange}
  name="anonymous"
  value="yes"
>
  Write anonymously
</Checkbox>
<output>{checked}</output>
