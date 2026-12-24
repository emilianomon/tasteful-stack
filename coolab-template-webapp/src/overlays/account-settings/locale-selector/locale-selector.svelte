<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import * as Select from '@self/shadcn/components/ui/select';
  import { AppStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { locale as l } from './locale-selector.locale';

  function selectLocale(value: string) {
    const code = AppStore.supportedLocales.find((item) => {
      const matches = item === value;
      return matches;
    });

    if(!code) {
      throw new Error('The selected locale is not supported.');
    }

    AppStore.state.data.locale = code;
  }
</script>

<Select.Root
  type='single'
  value={AppStore.state.data.locale}
  onValueChange={selectLocale}
>
  {@const locale = l(AppStore.state.data.locale)}
  <Select.Trigger
    aria-label={locale.ariaLabel}
    class={styles.trigger}
  >
    {locale.languages[AppStore.state.data.locale]}
  </Select.Trigger>
  <Select.Content>
    {#each AppStore.supportedLocales as code (code)}
      <Select.Item
        class={styles.item}
        label={locale.languages[code]}
        value={code}
      >
        {locale.languages[code]}
      </Select.Item>
    {/each}
  </Select.Content>
</Select.Root>

<script lang='ts' module>
  const styles = {
    item: ctw`
      ${cursorPointer}
    `,
    trigger: ctw`
      w-32
      max-w-full
      bg-background
      ${cursorPointer}
    `,
  } satisfies CtwStyles;
</script>
