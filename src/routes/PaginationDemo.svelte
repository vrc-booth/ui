<script lang="ts">
  import { Pagination } from '../lib/index.js';

  const labels = {
    navigation: '페이지',
    first: '첫 페이지',
    previous: '이전 페이지',
    next: '다음 페이지',
    last: '마지막 페이지',
  };

  let page = $state(1);
  let compactPage = $state(1);
  let pendingPage = $state<number | undefined>(undefined);
  let timer: ReturnType<typeof setTimeout> | undefined;

  const navigate = (target: number) => {
    pendingPage = target;
    clearTimeout(timer);
    timer = setTimeout(() => {
      page = target;
      pendingPage = undefined;
    }, 1500);
  };

  const fixed = [
    { name: '마지막 쪽', page: 10 },
    { name: '이동 중', page: 3, pendingPage: 4 },
    { name: '막음', page: 5, disabled: true },
  ];
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">쪽 이동</h3>
  <section aria-label="눌러 보는 쪽 이동">
    <Pagination
      {page}
      maxPage={10}
      {labels}
      {pendingPage}
      onNavigate={navigate}
    />
  </section>
  <section aria-label="좁은 쪽 이동">
    <h4 class="text-sm text-neutral-500 dark:text-neutral-400">좁은 쪽 이동</h4>
    <Pagination
      variant="compact"
      page={compactPage}
      maxPage={10}
      {labels}
      onNavigate={(target) => (compactPage = target)}
    />
  </section>
  {#each fixed as example (example.name)}
    <section aria-label={example.name}>
      <h4 class="text-sm text-neutral-500 dark:text-neutral-400">
        {example.name}
      </h4>
      <Pagination
        page={example.page}
        maxPage={10}
        {labels}
        pendingPage={example.pendingPage}
        disabled={example.disabled}
        onNavigate={() => undefined}
      />
    </section>
  {/each}
</div>
