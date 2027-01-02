<script lang="ts">
  import Carousel from '../lib/Carousel.svelte';

  let { ids, onopen }: { ids: string[]; onopen: () => void } = $props();
  const labels = {
    region: '목록',
    previous: '이전',
    next: '다음',
    position: (current: number, total: number) =>
      `${total}개 중 ${current}번째`,
  };
</script>

<Carousel items={ids.map((id) => ({ id }))} {labels}>
  {#snippet children(index)}
    <a
      href="/{ids[index]}"
      onclick={(event) => {
        event.preventDefault();
        onopen();
      }}>{ids[index]}</a
    >
  {/snippet}
</Carousel>
