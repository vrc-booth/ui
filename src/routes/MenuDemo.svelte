<script lang="ts">
  import { IconCheck, IconChevronDown } from '@tabler/icons-svelte';
  import { Menu, MenuItem, SelectMenu } from '../lib/index.js';

  const items = ['기본 항목', '현재 항목'];
  const sortOptions = [
    { value: 'new', label: '최신순' },
    { value: 'price', label: '가격순' },
    { value: 'reviews', label: '리뷰 많은 순' },
  ];

  let open = $state(false);
  let current = $state('현재 항목');
  let sort = $state('new');
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">메뉴</h3>
  <div class="flex flex-wrap items-center gap-2">
    <Menu bind:open contentClass="p-1">
      {#snippet trigger({ props })}
        <button
          {...props}
          type="button"
          class="flex min-h-11 items-center gap-1.5 rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-200 md:min-h-9 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
        >
          메뉴 열기
          <IconChevronDown class="size-3.5 opacity-60" />
        </button>
      {/snippet}
      {#each items as item (item)}
        <MenuItem
          onSelect={() => {
            current = item;
            open = false;
          }}
        >
          <span
            class="menu-item aria-[current=true]:font-semibold aria-[current=true]:text-(--color-brand) dark:aria-[current=true]:text-(--color-brand-light)"
            aria-current={item === current ? 'true' : undefined}
          >
            <span
              class="flex size-4 items-center justify-center text-(--color-brand) dark:text-(--color-brand-light)"
              >{#if item === current}<IconCheck class="size-4" />{/if}</span
            >
            {item}
          </span>
        </MenuItem>
      {/each}
      <MenuItem onSelect={() => (open = false)}>
        <span class="menu-item text-red-500 dark:text-red-400">
          <span class="size-4"></span>
          위험 항목
        </span>
      </MenuItem>
    </Menu>
  </div>

  <h3 class="text-base font-semibold">선택 메뉴</h3>
  <div class="flex flex-wrap items-center gap-2">
    <SelectMenu
      options={sortOptions}
      value={sort}
      onSelect={(value) => (sort = value)}
      ariaLabel="정렬"
    />
    <SelectMenu
      options={sortOptions}
      value={sort}
      onSelect={(value) => (sort = value)}
      ariaLabel="정렬 비활성"
      disabled
      placeholder="고를 수 없음"
    />
  </div>
</div>
