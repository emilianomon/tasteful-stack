<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { Button } from '@self/shadcn/components/ui/button';
  import { AppStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { locale as l } from './notifications-button.locale';

  const unreadCount = 5;
  let locale = $derived(l(AppStore.state.data.locale));
</script>

<Button
  aria-label={locale.ariaLabel(unreadCount)}
  class={styles.trigger}
  size='icon'
  type='button'
  variant='ghost'
>
  <Icon type='bell' />
  <span class={styles.badge}>{unreadCount}</span>
</Button>

<script lang='ts' module>
  const styles = {
    badge: ctw`
      absolute
      -top-1
      -right-1
      h-4
      min-w-4
      rounded-full
      bg-primary
      px-1
      text-center
      text-[0.6rem]
      leading-4
      font-medium
      text-primary-foreground
    `,
    trigger: ctw`
      relative
      ${cursorPointer}
    `,
  } satisfies CtwStyles;
</script>
