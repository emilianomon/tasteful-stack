<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Avatar, Icon } from '@self/atoms';
  import { WorkspaceSettingsOverlayController } from '@self/overlays/workspace-settings';
  import * as DropdownMenu from '@self/shadcn/components/ui/dropdown-menu';
  import * as Sidebar from '@self/shadcn/components/ui/sidebar';
  import { AppStore, WorkspaceStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { locale as l } from './workspaces.locale';

  const controller = WorkspaceSettingsOverlayController.get();

  let switchableWorkspaces = $derived(WorkspaceStore.state.data.items.filter((workspace) => {
    const isNotSelected = workspace.id !== WorkspaceStore.state.data.selectedId;
    return isNotSelected;
  }));

  function open() {
    controller.open();
  }

  function openAdd() {
    controller.openAdd();
  }

  function selectionHandler(id: string) {
    function handleSelection() {
      WorkspaceStore.select(id);
    }

    return handleSelection;
  }
</script>

{#if WorkspaceStore.selected}
  {@const locale = l(AppStore.state.data.locale)}
  <Sidebar.Menu class={styles.menu}>
    <Sidebar.MenuItem class={styles.menuItem}>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet child({ props })}
            <Sidebar.MenuButton {...props} class={styles.trigger} size='lg'>
              <Avatar
                name={WorkspaceStore.selected.name}
                src={WorkspaceStore.selected.picture}
                type='squared'
              />
              <span class={styles.name}>{WorkspaceStore.selected.name}</span>
              <Icon type='chevrons-up-down' class={styles.chevron} />
            </Sidebar.MenuButton>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content class={styles.content} align='start'>
          <DropdownMenu.Item
            class={styles.dropdownItem}
            onclick={open}
          >
            {locale.settingsLabel}
            <Icon type='settings' class={styles.icon} />
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Label>{locale.switchWorkspaceLabel}</DropdownMenu.Label>
          <DropdownMenu.Group>
            {#each switchableWorkspaces as workspace (workspace.id)}
              <DropdownMenu.Item
                class={styles.workspaceItem}
                onclick={selectionHandler(workspace.id)}
              >
                <Avatar class={styles.avatar} name={workspace.name} src={workspace.picture} type='squared' />
                <span class={styles.workspaceLabel}>{workspace.name}</span>
              </DropdownMenu.Item>
            {/each}
          </DropdownMenu.Group>
          <DropdownMenu.Separator />
          <DropdownMenu.Item
            class={styles.dropdownItem}
            onclick={openAdd}
          >
            {locale.addWorkspaceLabel}
            <Icon type='plus' class={styles.icon} />
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </Sidebar.MenuItem>
  </Sidebar.Menu>
{/if}

<script lang='ts' module>
  const styles = {
    avatar: ctw`
      size-7
    `,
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
      ${cursorPointer}
    `,
    workspaceItem: ctw`
      gap-2
      p-2
      ${cursorPointer}
    `,
    workspaceLabel: ctw`
      min-w-0
      flex-1
      truncate
    `,
  } satisfies CtwStyles;
</script>
