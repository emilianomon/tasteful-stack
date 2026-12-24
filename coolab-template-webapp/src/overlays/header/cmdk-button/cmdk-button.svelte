<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { CmdkOverlayController } from '@self/overlays/cmdk';
  import { Button } from '@self/shadcn/components/ui/button';
  import { AppStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { locale as l } from './cmdk-button.locale';

  const controller = CmdkOverlayController.get();

  let locale = $derived(l(AppStore.state.data.locale));

  function open() {
    controller.open();
  }
</script>

<Button
  aria-label={locale.openCommandMenuLabel}
  class={styles.trigger}
  onclick={open}
  type='button'
  variant='outline'
>
  <Icon type='search' />
  <span class={styles.placeholder}>{locale.searchCommandLabel}</span>
  <kbd class={styles.triggerShortcut}>⌘K</kbd>
</Button>

<script lang='ts' module>
  const styles = {
    placeholder: ctw`
      min-w-0
      flex-1
      truncate
      text-start
    `,
    trigger: ctw`
      w-[175px]
      max-w-64
      text-muted-foreground
      ${cursorPointer}
    `,
    triggerShortcut: ctw`
      hidden
      shrink-0
      rounded
      border
      border-border
      bg-muted
      px-1.5
      py-0.5
      text-xs
      font-medium
      text-muted-foreground
      sm:inline-flex
    `,
  } satisfies CtwStyles;
</script>
