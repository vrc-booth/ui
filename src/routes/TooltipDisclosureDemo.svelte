<script lang="ts">
  import {
    IconMenu2,
    IconMoon,
    IconSpeakerphone,
    IconX,
  } from '@tabler/icons-svelte';
  import { Block, Button, Disclosure, Tooltip } from '../lib/index.js';
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">툴팁</h3>
  <div class="flex items-center gap-1">
    <Tooltip text="툴팁 글자">
      {#snippet children({ props })}
        <Button {...props} variant="icon" aria-label="툴팁 보기">
          <IconMoon class="size-5" />
        </Button>
      {/snippet}
    </Tooltip>
  </div>

  <h3 class="text-base font-semibold">접기</h3>
  <div class="flex items-start gap-2">
    <Disclosure triggerLabel="접기 열기" contentClass="mt-2">
      {#snippet trigger({ open })}
        {#if open}
          <IconX class="size-5" />
        {:else}
          <IconMenu2 class="size-5" />
        {/if}
      {/snippet}
      <Block variant="notice" class="text-sm">펼친 내용</Block>
    </Disclosure>
    <Disclosure triggerLabel="접기 비활성" disabled>
      {#snippet trigger()}
        <IconMenu2 class="size-5" />
      {/snippet}
      <p>열리지 않는 내용</p>
    </Disclosure>
  </div>
  <Block variant="notice" padding="none" class="p-1">
    <Disclosure variant="row" contentClass="pt-1 pr-3 pb-2 pl-9 text-xs">
      {#snippet trigger({ open })}
        <IconSpeakerphone class="size-4 shrink-0" aria-hidden="true" />
        <span class="min-w-0 flex-1 text-xs" class:truncate={!open}>
          줄 전체를 눌러 펼치는 안내입니다. 접혀 있을 때는 긴 문장을 한 줄로
          줄이고, 펼치면 문장 전체와 아래의 상세 내용을 함께 보여 줍니다.
        </span>
      {/snippet}
      <p>펼친 내용</p>
    </Disclosure>
    <Disclosure variant="row" disabled>
      {#snippet trigger()}
        <span class="text-xs">줄 접기 비활성</span>
      {/snippet}
      <p>열리지 않는 내용</p>
    </Disclosure>
  </Block>
</div>
