<script lang="ts">
  import { Block, Checkbox, FormField, Input, Textarea } from '../lib/index.js';

  const max = 40;
  const uid = $props.id();

  let anonymous = $state(false);
  let alerts = $state(true);
  let body = $state('글자 수를 세는 여러 줄 입력');
  let name = $state('');
  const bodyOver = $derived(body.length > max);
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">체크박스와 폼 칸</h3>
  <Checkbox bind:checked={anonymous}>익명으로 쓰기</Checkbox>
  <Checkbox description="이름 대신 익명으로 보입니다."
    >설명 있는 체크박스</Checkbox
  >
  <Checkbox checked disabled>켜진 채로 비활성 체크박스</Checkbox>
  <Block variant="card" class="flex flex-col">
    <Checkbox placement="end" bind:checked={alerts}>설정 줄 체크박스</Checkbox>
    <Checkbox
      placement="end"
      class="border-t border-neutral-200 pt-2 dark:border-neutral-800"
      disabled>설정 줄 비활성</Checkbox
    >
  </Block>
  <FormField
    label="이름"
    forId="{uid}-name"
    required
    help="화면에 보이는 이름입니다."
    helpId="{uid}-name-help"
  >
    <Input
      id="{uid}-name"
      variant="form"
      bind:value={name}
      required
      aria-describedby="{uid}-name-help"
    />
  </FormField>
  <FormField
    label="리뷰 본문"
    forId="{uid}-body"
    help="{max}자까지 씁니다."
    helpId="{uid}-body-help"
    error={bodyOver ? '글자 수가 너무 많습니다.' : undefined}
    errorId="{uid}-body-error"
    counter={{
      current: body.length,
      max,
      label: '글자 수',
      id: `${uid}-body-count`,
    }}
  >
    <Textarea
      id="{uid}-body"
      variant="outline"
      bind:value={body}
      rows={2}
      aria-invalid={bodyOver ? 'true' : undefined}
      aria-describedby={bodyOver
        ? `${uid}-body-help ${uid}-body-count ${uid}-body-error`
        : `${uid}-body-help ${uid}-body-count`}
    />
  </FormField>
</div>
