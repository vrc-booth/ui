<script lang="ts">
  import { Block, Carousel } from '../lib/index.js';

  const items = [
    {
      id: 'keyboard',
      title: '키보드',
      text: '좌우 방향키로 앞뒤 항목을 봅니다.',
    },
    { id: 'touch', title: '터치', text: '화면을 가로로 밀어 항목을 넘깁니다.' },
    {
      id: 'edges',
      title: '처음과 끝',
      text: 'Home과 End로 첫 항목과 끝 항목을 봅니다.',
    },
  ];

  const labels = {
    region: '캐러셀 사용법',
    previous: '이전 항목',
    next: '다음 항목',
    position: (current: number, total: number) =>
      `총 ${total}개 중 ${current}번째`,
  };
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">캐러셀</h3>
  <Carousel {items} {labels}>
    {#snippet children(index)}
      <Block variant="card">
        <h4 class="font-semibold">{items[index].title}</h4>
        <p class="mt-2 text-sm">{items[index].text}</p>
      </Block>
    {/snippet}
  </Carousel>
</div>
