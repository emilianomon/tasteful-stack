<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Avatar, Icon } from '@self/atoms';
  import { AccountSettingsOverlayController } from '@self/overlays/account-settings';
  import { ProfileSettingsOverlayController } from '@self/overlays/profile-settings';
  import * as DropdownMenu from '@self/shadcn/components/ui/dropdown-menu';
  import * as Sidebar from '@self/shadcn/components/ui/sidebar';
  import { AppStore, UserStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { SideMenuOverlayController } from '../side-menu.overlay.controller.svelte';
  import { locale as l } from './account.locale';

  const accountSettingsController = AccountSettingsOverlayController.get();
  const profileSettingsController = ProfileSettingsOverlayController.get();
  const sideMenuController = SideMenuOverlayController.get();

  function openProfile() {
    profileSettingsController.open();
  }

  function openSettings() {
    accountSettingsController.open();
  }

  async function logout() {
    await sideMenuController.logout();
  }
</script>

<Sidebar.Menu class={styles.menu}>
  {@const locale = l(AppStore.state.data.locale)}
  {@const label = UserStore.state.data.name || UserStore.state.data.email}
  <Sidebar.MenuItem class={styles.menuItem}>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Sidebar.MenuButton {...props} class={styles.trigger} size='lg'>
            <Avatar name={label} src={UserStore.state.data.picture} type='rounded' />
            <span class={styles.name}>{label}</span>
            <Icon type='ellipsis-vertical' class={styles.chevron} />
          </Sidebar.MenuButton>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content class={styles.content} align='start'>
        <DropdownMenu.Label>{locale.myAccountLabel}</DropdownMenu.Label>
        <DropdownMenu.Group>
          <DropdownMenu.Item
            class={styles.dropdownItem}
            onclick={openProfile}
          >
            {locale.profileLabel}
            <Icon type='user' class={styles.icon} />
          </DropdownMenu.Item>
          <DropdownMenu.Item
            class={styles.dropdownItem}
            onclick={openSettings}
          >
            {locale.settingsLabel}
            <Icon type='settings' class={styles.icon} />
          </DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Label>{locale.resourcesLabel}</DropdownMenu.Label>
        <DropdownMenu.Item disabled>
          {locale.docsLabel}
          <Icon type='square-arrow-out-up-right' class={styles.icon} />
        </DropdownMenu.Item>
        <DropdownMenu.Item disabled>
          {locale.communityLabel}
          <Icon type='square-arrow-out-up-right' class={styles.icon} />
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item class={styles.dropdownItem} onclick={logout}>
          {locale.logoutLabel}
          <Icon type='log-out' class={styles.icon} />
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </Sidebar.MenuItem>
</Sidebar.Menu>

<script lang='ts' module>
  const styles = {
    chevron: ctw`
      ms-auto
      shrink-0
    `,
    content: ctw`
      w-(--bits-dropdown-menu-anchor-width)
      min-w-56
    `,
    dropdownItem: ctw`
      ${cursorPointer}
    `,
    icon: ctw`
      ms-auto
      size-3.5
      text-muted-foreground
    `,
    menu: ctw`
      w-full
      min-w-0
    `,
    menuItem: ctw`
      w-full
      min-w-0
    `,
    name: ctw`
      min-w-0
      flex-1
      truncate
      text-start
    `,
    trigger: ctw`
      w-full
      min-w-0
      h-auto
      hover:bg-sidebar-border
      ${cursorPointer}
    `,
  } satisfies CtwStyles;
</script>
