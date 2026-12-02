<script lang="ts">
  import { untrack } from 'svelte';
  import ScoreInput from '../lib/ScoreInput.svelte';

  type Props = {
    initial?: number;
    disabled?: boolean;
    size?: 'default' | 'compact';
    clearLabel?: string;
    onchange?: (score: number) => void;
  };

  let {
    initial = 0,
    disabled = false,
    size,
    clearLabel = 'Clear',
    onchange,
  }: Props = $props();
  let score = $state(untrack(() => initial));
</script>

<ScoreInput bind:score label="Rate" {clearLabel} {disabled} {size} {onchange} />
<output>{score}</output>
