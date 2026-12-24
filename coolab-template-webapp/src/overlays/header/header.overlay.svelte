<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { Button } from '@self/shadcn/components/ui/button';
  import * as Sidebar from '@self/shadcn/components/ui/sidebar';
  import { AppStore } from '@self/stores';

  import { CmdkButton } from './cmdk-button';
  import { locale as l } from './header.overlay.locale';
  import { NotificationsButton } from './notifications-button';

  let locale = $derived(l(AppStore.state.data.locale));
  const sidebar = Sidebar.useSidebar();

  function toggleSidebar() {
    sidebar.toggle();
  }
</script>

<header class={styles.wrapper}>
  <Button
    aria-label={locale.toggleSideMenuLabel}
    onclick={toggleSidebar}
    size='icon'
    type='button'
    variant='ghost'
  >
    <Icon type='panel-left' class={styles.panelIcon} />
  </Button>

  <div class={styles.actions}>
    <CmdkButton />
    <NotificationsButton />
  </div>
</header>

<script lang='ts' module>
  const styles = {
    actions: ctw`
      flex
      min-w-0
      flex-1
      items-center
      justify-end
      gap-2
    `,
    panelIcon: ctw`
      size-5
    `,
    wrapper: ctw`
      flex
      min-h-16
      w-full
      items-center
      gap-3
      px-4
      py-3
    `,
  } satisfies CtwStyles;
</script>
