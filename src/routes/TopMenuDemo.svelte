<script lang="ts">
  import { IconBell, IconMoon } from '@tabler/icons-svelte';
  import { Block, Button, NavLink, Tooltip, TopMenu } from '../lib/index.js';

  const links = [
    { key: 'home', label: '홈' },
    { key: 'products', label: '상품' },
    { key: 'shop', label: '상점' },
  ];
  const items = links.map((link) => ({
    ...link,
    href: `#top-menu-${link.key}`,
    current: link.key === 'products',
  }));

  const toolButtons = [
    { label: '알림 목록', icon: IconBell },
    { label: '다크 모드', icon: IconMoon },
  ];
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">상단 메뉴</h3>
  <div class="relative">
    <TopMenu
      brandHref="#top-menu-home"
      brandLabel="VRC-BOOTH"
      navLabel="메뉴"
      {items}
    >
      {#snippet tools()}
        {#each toolButtons as tool (tool.label)}
          <Tooltip text={tool.label}>
            {#snippet children({ props })}
              <Button {...props} variant="icon" aria-label={tool.label}>
                <tool.icon class="size-5" />
              </Button>
            {/snippet}
          </Tooltip>
        {/each}
      {/snippet}
      {#snippet mobileUser()}
        <span class="text-sm font-semibold">사용자 줄</span>
      {/snippet}
      {#snippet mobileFooter()}
        <span class="text-xs text-neutral-600 dark:text-neutral-300"
          >바닥 줄</span
        >
      {/snippet}
    </TopMenu>
  </div>

  <h3 class="text-base font-semibold">세로 탐색 링크</h3>
  <nav aria-label="페이지 위 세로 탐색" class="flex flex-col gap-1">
    {#each items as item (item.key)}
      <NavLink href={item.href} current={item.current}>{item.label}</NavLink>
    {/each}
  </nav>
  <Block
    variant="card"
    padding="sm"
    as="nav"
    aria-label="카드 안 세로 탐색"
    class="flex flex-col gap-1"
  >
    {#each items as item (item.key)}
      <NavLink href={item.href} current={item.current} surface="card"
        >{item.label}</NavLink
      >
    {/each}
  </Block>
</div>
