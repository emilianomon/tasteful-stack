<script lang='ts'>
  import * as Command from '@packages/command';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { AccountSettingsOverlayController } from '@self/overlays/account-settings';
  import { ProfileSettingsOverlayController } from '@self/overlays/profile-settings';
  import { SideMenuOverlayController } from '@self/overlays/side-menu';
  import { WorkspaceSettingsOverlayController } from '@self/overlays/workspace-settings';
  import { authenticatedRoutes } from '@self/router';
  import * as Sidebar from '@self/shadcn/components/ui/sidebar';
  import { AppStore, WorkspaceStore } from '@self/stores';
  import {
    PresentationUtil,
    PromiseUtil,
    WindowUtil,
  } from '@self/utils';

  import { CmdkOverlayController } from './cmdk.overlay.controller.svelte';
  import { locale as l } from './cmdk.overlay.locale';

  type ActionItem = {
    action:
      | 'account-settings'
      | 'add-workspace'
      | 'home'
      | 'invite-member'
      | 'language'
      | 'profile'
      | 'theme'
      | 'toggle-sidebar'
      | 'usage'
      | 'workspace-settings';
    description: string;
    icon: 'house' | 'chart-line' | 'panel-left' | 'sun' | 'moon' | 'globe' | 'user' | 'settings' | 'plus' | 'user-plus' | 'building-2';
    id: string;
    label: string;
    shortcut?: string;
  };

  const accountSettingsController = AccountSettingsOverlayController.get();
  const controller = CmdkOverlayController.get();
  const profileSettingsController = ProfileSettingsOverlayController.get();
  const sideMenuController = SideMenuOverlayController.get();
  const workspaceSettingsController = WorkspaceSettingsOverlayController.get();
  const sidebar = Sidebar.useSidebar();

  let search = $state('');

  let locale = $derived(l(AppStore.state.data.locale));
  let normalizedSearch = $derived(PresentationUtil.normalizeSearchValue(search.trim()));
  let actions = $derived([{
    action: 'home',
    description: locale.items.home.description,
    icon: 'house',
    id: 'home',
    label: locale.items.home.label,
  }, {
    action: 'usage',
    description: locale.items.usage.description,
    icon: 'chart-line',
    id: 'usage',
    label: locale.items.usage.label,
  }, {
    action: 'toggle-sidebar',
    description: locale.items.sidebar.description,
    icon: 'panel-left',
    id: 'sidebar',
    label: locale.items.sidebar.label,
    shortcut: '⌘⇧S',
  }, {
    action: 'theme',
    description: locale.items.theme.description,
    icon: AppStore.state.data.theme === 'dark'
      ? 'sun'
      : 'moon',
    id: 'theme',
    label: locale.items.theme.label,
  }, {
    action: 'language',
    description: locale.items.language.description,
    icon: 'globe',
    id: 'language',
    label: locale.items.language.label,
  }, {
    action: 'profile',
    description: locale.items.profile.description,
    icon: 'user',
    id: 'profile',
    label: locale.items.profile.label,
  }, {
    action: 'account-settings',
    description: locale.items.accountSettings.description,
    icon: 'settings',
    id: 'account-settings',
    label: locale.items.accountSettings.label,
  }, {
    action: 'add-workspace',
    description: locale.items.addWorkspace.description,
    icon: 'plus',
    id: 'add-workspace',
    label: locale.items.addWorkspace.label,
  }, {
    action: 'invite-member',
    description: locale.items.inviteMember.description,
    icon: 'user-plus',
    id: 'invite-member',
    label: locale.items.inviteMember.label,
  }, {
    action: 'workspace-settings',
    description: locale.items.workspaceSettings.description,
    icon: 'building-2',
    id: 'workspace-settings',
    label: locale.items.workspaceSettings.label,
  }] satisfies Array<ActionItem>);
  let filteredActions = $derived(actions.filter((item) => {
    const isMatching = matchesSearch([
      item.action,
      item.description,
      item.label,
    ]);

    return isMatching;
  }));
  let filteredWorkspaces = $derived(WorkspaceStore.state.data.items.filter((workspace) => {
    if(WorkspaceStore.state.data.items.length <= 1) {
      return false;
    }

    const isMatching = matchesSearch([
      locale.switchDescription(workspace.name),
      locale.switchLabel,
      'switch-workspace',
      workspace.name,
    ]);

    return isMatching;
  }));

  $effect(() => {
    if(controller.state.data.isOpened) {
      search = '';
    }
  });

  function getIsOpened() {
    return controller.state.data.isOpened;
  }

  function setIsOpened(value: boolean) {
    controller.state.data.isOpened = value;
  }

  function handleKeydown(event: KeyboardEvent) {
    WindowUtil.onShortcut({
      callback: () => {
        const isAnotherDialogOpened = Boolean(document.querySelector('[data-slot="dialog-content"]'));

        if(isAnotherDialogOpened) {
          return;
        }

        controller.open();
      },
      event,
      keys: ['mod', 'k'],
    });

    WindowUtil.onShortcut({
      callback: () => {
        sidebar.toggle();
      },
      event,
      keys: ['mod', 'shift', 's'],
    });
  }

  function actionHandler(value:
    | 'account-settings'
    | 'add-workspace'
    | 'home'
    | 'invite-member'
    | 'language'
    | 'profile'
    | 'theme'
    | 'toggle-sidebar'
    | 'usage'
    | 'workspace-settings') {
    async function handleAction() {
      controller.state.data.isOpened = false;
      await PromiseUtil.sleep(100);

      if(value === 'home' || value === 'usage') {
        const route = value === 'home'
          ? authenticatedRoutes.home
          : authenticatedRoutes.usage;
        await sideMenuController.navigate(route);

        if(sidebar.isMobile) {
          sidebar.setOpenMobile(false);
        }
      }

      if(value === 'toggle-sidebar') {
        sidebar.toggle();
      }

      if(value === 'theme') {
        AppStore.toggleTheme();
      }

      if(value === 'language') {
        const currentIndex = AppStore.supportedLocales.findIndex((code) => {
          const isCurrentLocale = code === AppStore.state.data.locale;
          return isCurrentLocale;
        });
        const nextLocale = AppStore.supportedLocales[currentIndex + 1] ?? AppStore.supportedLocales[0];

        if(!nextLocale) {
          throw new Error('A supported language is required to change the app language.');
        }

        AppStore.state.data.locale = nextLocale;
      }

      if(value === 'profile') {
        profileSettingsController.open();
      }

      if(value === 'account-settings') {
        accountSettingsController.open();
      }

      if(value === 'add-workspace') {
        workspaceSettingsController.openAdd();
      }

      if(value === 'invite-member') {
        if(!workspaceSettingsController.canTransition()) {
          return;
        }

        workspaceSettingsController.open('members');
        queueMicrotask(() => {
          if(!workspaceSettingsController.members) {
            throw new Error('Workspace member actions are unavailable.');
          }

          workspaceSettingsController.members.openInviteDialog();
        });
      }

      if(value === 'workspace-settings') {
        workspaceSettingsController.open();
      }
    }

    return handleAction;
  }

  async function logout() {
    controller.state.data.isOpened = false;
    await PromiseUtil.sleep(100);
    await sideMenuController.logout();
  }

  function workspaceHandler(id: string) {
    function handleWorkspace() {
      WorkspaceStore.select(id);
      controller.state.data.isOpened = false;
    }

    return handleWorkspace;
  }

  function matchesSearch(values: Array<string>) {
    if(!normalizedSearch) {
      return true;
    }

    const isMatching = values.some((value) => {
      const normalizedValue = PresentationUtil.normalizeSearchValue(value);
      const isMatchingValue = normalizedValue.includes(normalizedSearch);

      return isMatchingValue;
    });

    return isMatching;
  }

</script>

<svelte:window onkeydown={handleKeydown} />

<Command.Dialog bind:open={getIsOpened, setIsOpened}>
  <Command.Content aria-label={locale.ariaLabel} preventScroll={false}>
    <Command.Root label={locale.ariaLabel} loop shouldFilter={false}>
      {@const isLogoutMatching = matchesSearch([
        locale.logoutDescription,
        locale.logoutLabel,
        'log-out',
        'logout',
        'sign-out',
      ])}
      {@const hasResults = Boolean(filteredActions.length) || Boolean(filteredWorkspaces.length) || isLogoutMatching}
      <div aria-label={locale.placeholder} class={styles.search} role='search'>
        <Icon class={styles.searchIcon} type='search' />
        <Command.Input
          aria-label={locale.placeholder}
          class={styles.searchInput}
          placeholder={locale.placeholder}
          bind:value={search}
        />
      </div>
      <Command.List>
        {#if hasResults}
          {#if filteredActions.length}
            <Command.Group heading={locale.actionsLabel}>
              {#each filteredActions as item (item.id)}
                <Command.Item
                  onSelect={actionHandler(item.action)}
                  value={`${item.label} ${item.description} ${item.action}`}
                >
                  <Command.ItemIcon>
                    <Icon type={item.icon} />
                  </Command.ItemIcon>
                  <Command.ItemLabels>
                    <span>{item.label}</span>
                    <Command.ItemDescription>{item.description}</Command.ItemDescription>
                  </Command.ItemLabels>
                  {#if item.shortcut}
                    <Command.Shortcut>{item.shortcut}</Command.Shortcut>
                  {/if}
                </Command.Item>
              {/each}
            </Command.Group>
          {/if}

          {#if filteredWorkspaces.length}
            <Command.Group heading={locale.workspacesLabel}>
              {#each filteredWorkspaces as workspace (workspace.id)}
                <Command.Item
                  onSelect={workspaceHandler(workspace.id)}
                  value={`${locale.switchLabel} ${workspace.name} ${workspace.id}`}
                >
                  <Command.ItemIcon>
                    <Icon type='chevrons-up-down' />
                  </Command.ItemIcon>
                  <Command.ItemLabels>
                    <span>{workspace.name}</span>
                    <Command.ItemDescription>
                      {locale.switchDescription(workspace.name)}
                    </Command.ItemDescription>
                  </Command.ItemLabels>
                  {#if workspace.id === WorkspaceStore.state.data.selectedId}
                    <Icon class={styles.checkIcon} type='check' />
                  {/if}
                </Command.Item>
              {/each}
            </Command.Group>
          {/if}

          {#if isLogoutMatching}
            <Command.Group heading={locale.sessionLabel}>
              <Command.Item
                onSelect={logout}
                value={`${locale.logoutLabel} ${locale.logoutDescription}`}
              >
                <Command.ItemIcon>
                  <Icon type='log-out' />
                </Command.ItemIcon>
                <Command.ItemLabels>
                  <span>{locale.logoutLabel}</span>
                  <Command.ItemDescription>{locale.logoutDescription}</Command.ItemDescription>
                </Command.ItemLabels>
              </Command.Item>
            </Command.Group>
          {/if}
        {:else}
          <Command.Empty>{locale.emptyLabel}</Command.Empty>
        {/if}
      </Command.List>
    </Command.Root>
  </Command.Content>
</Command.Dialog>

<script lang='ts' module>
  const styles = {
    checkIcon: ctw`
      shrink-0
    `,
    search: ctw`
      m-2
      flex
      h-10
      min-w-0
      shrink-0
      items-center
      gap-2
      rounded-md
      border
      border-border
      px-3
      focus-within:ring-2
      focus-within:ring-ring
    `,
    searchIcon: ctw`
      size-4
      shrink-0
      text-muted-foreground
    `,
    searchInput: ctw`
      h-full
      min-w-0
      w-full
      flex-1
      rounded-none
      border-0
      bg-transparent
      dark:bg-transparent
      px-0
      py-1
      text-base
      md:text-sm
      shadow-none
      outline-none
      transition-colors
      placeholder:text-muted-foreground
      focus-visible:border-transparent
      focus-visible:ring-0
      focus-visible:ring-offset-0
    `,
  } satisfies CtwStyles;
</script>
