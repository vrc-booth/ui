<script lang="ts">
  import { Alert, Block, Button } from '../lib/index.js';

  const tones = [
    { tone: 'neutral', inline: '줄 안 안내', box: '안내 상자' },
    { tone: 'warning', inline: '줄 안 경고', box: '경고 상자' },
    { tone: 'success', inline: '줄 안 성공', box: '성공 상자' },
    { tone: 'error', inline: '줄 안 오류', box: '오류 상자' },
  ] as const;

  const uid = $props.id();
  let successShown = $state(true);
  let secretShown = $state(true);
</script>

<div id="{uid}-alerts" class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">알림 상자</h3>
  {#each tones as { tone, inline } (tone)}
    <Alert {tone}>{inline}</Alert>
  {/each}
  {#each tones as { tone, box } (tone)}
    <Alert {tone} variant="box" title="{box} 제목">{box} 본문</Alert>
  {/each}
  {#if successShown}
    <Alert
      tone="success"
      dismissLabel="성공 닫기"
      ondismiss={() => (successShown = false)}
    >
      {#snippet action()}
        <a
          href="#{uid}-alerts"
          class="font-medium text-green-800 underline underline-offset-2 dark:text-green-300"
          >보기</a
        >
      {/snippet}
      행동과 닫기가 있는 줄 안 성공
    </Alert>
  {:else}
    <Button type="button" class="w-fit" onclick={() => (successShown = true)}
      >성공 다시 보이기</Button
    >
  {/if}
  {#if secretShown}
    <Alert
      tone="warning"
      variant="box"
      role="status"
      title="지금만 보이는 값"
      dismissLabel="경고 닫기"
      ondismiss={() => (secretShown = false)}
    >
      <code
        class="block rounded-lg bg-white px-3 py-2.5 font-mono text-sm break-all text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
        >vbm_example</code
      >
    </Alert>
  {:else}
    <Button type="button" class="w-fit" onclick={() => (secretShown = true)}
      >경고 다시 보이기</Button
    >
  {/if}
  <Block variant="card" class="flex flex-col gap-3">
    <Alert>카드 안 줄 안 안내</Alert>
    <Alert tone="error" variant="box" title="카드 안 오류 상자">
      {#snippet action()}
        <Button type="button" variant="secondary" surface="card" size="small"
          >다시 시도</Button
        >
      {/snippet}
      저장하지 못했습니다.
    </Alert>
  </Block>
</div>
