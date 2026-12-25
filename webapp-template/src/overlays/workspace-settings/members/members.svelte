<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Avatar, Icon } from '@self/atoms';
  import { Button } from '@self/shadcn/components/ui/button';
  import * as DropdownMenu from '@self/shadcn/components/ui/dropdown-menu';
  import * as Table from '@self/shadcn/components/ui/table';
  import { AppStore, WorkspaceStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { WorkspaceSettingsOverlayController } from '../workspace-settings.overlay.controller.svelte';
  import { EditDialog } from './edit-dialog';
  import { InviteDialog } from './invite-dialog';
  import { locale as l } from './members.locale';

  type WorkspaceMember = NonNullable<typeof WorkspaceStore.selected>['members'][number];

  const controller = WorkspaceSettingsOverlayController.get();

  type LocalState = {
    editingMemberId: string | undefined;
    isEditPending: boolean;
    isInvitePending: boolean;
    isInviteDialogOpened: boolean;
  };
  const localState = $state<LocalState>({
    editingMemberId: undefined,
    isEditPending: false,
    isInviteDialogOpened: false,
    isInvitePending: false,
  });
  let locale = $derived(l(AppStore.state.data.locale));
  let isMemberEditDialogOpened = $derived(Boolean(localState.editingMemberId));

  $effect(() => controller.registerMembers({
    closeDialogs,
    isPending: () => localState.isEditPending || localState.isInvitePending,
    openInviteDialog,
  }));

  function openInviteDialog() {
    if(localState.isEditPending || localState.isInvitePending) {
      return;
    }

    localState.editingMemberId = undefined;
    localState.isInviteDialogOpened = true;
  }

  function closeDialogs() {
    if(localState.isEditPending || localState.isInvitePending) {
      return;
    }

    localState.editingMemberId = undefined;
    localState.isInviteDialogOpened = false;
  }

  function prepareEdit(member: WorkspaceMember) {
    function edit() {
      if(localState.isEditPending || localState.isInvitePending) {
        return;
      }

      localState.isInviteDialogOpened = false;
      localState.editingMemberId = member.id;
    }
    return edit;
  }

  function prepareRemoval(member: WorkspaceMember) {
    async function remove() {
      await WorkspaceStore.removeMember(member.id);
    }
    return remove;
  }

  function updateInviteOpen(value: boolean) {
    localState.isInviteDialogOpened = value;
  }

  function updateEditOpen(value: boolean) {
    if(!value) {
      localState.editingMemberId = undefined;
    }
  }
</script>

<div class={styles.wrapper}>
  <div class={styles.header}>
    <Button onclick={openInviteDialog}>
      {locale.inviteLabel}
    </Button>
  </div>

  <Table.Root>
    <Table.Header>
      <Table.Row>
        <Table.Head>{locale.memberHeader}</Table.Head>
        <Table.Head>{locale.emailHeader}</Table.Head>
        <Table.Head>{locale.nameHeader}</Table.Head>
        <Table.Head>{locale.roleHeader}</Table.Head>
        <Table.Head>{locale.statusHeader}</Table.Head>
        <Table.Head class={styles.actionsHead}>{locale.actionsHeader}</Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {#if WorkspaceStore.selected?.members.length}
        {#each WorkspaceStore.selected.members as member (member.id)}
          {@const memberLabel = member.name ?? member.email}
          <Table.Row>
            <Table.Cell>
              <Avatar class={styles.avatar} name={memberLabel} type='squared' />
            </Table.Cell>
            <Table.Cell>
              <span class={styles.emailLabel}>{member.email}</span>
            </Table.Cell>
            <Table.Cell>
              <span class={styles.nameLabel}>{member.name ?? member.email}</span>
            </Table.Cell>
            <Table.Cell>{locale.role(member.role)}</Table.Cell>
            <Table.Cell>
              <span class={styles.status}>{locale.statusActiveLabel}</span>
            </Table.Cell>
            <Table.Cell>
              <div class={styles.actionsCell}>
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger>
                    {#snippet child({ props })}
                      <Button size='icon-sm' variant='ghost' {...props}>
                        <Icon type='ellipsis-vertical' />
                        <span class={styles.srOnly}>{locale.memberActionsLabel}</span>
                      </Button>
                    {/snippet}
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Content align='end'>
                    <DropdownMenu.Item
                      class={styles.menuItem}
                      onclick={prepareEdit(member)}
                    >
                      {locale.editUserLabel}
                    </DropdownMenu.Item>
                    <DropdownMenu.Item
                      class={styles.menuItem}
                      onclick={prepareRemoval(member)}
                      variant='destructive'
                    >
                      {locale.removeUserLabel}
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Root>
              </div>
            </Table.Cell>
          </Table.Row>
        {/each}
      {:else}
        <Table.Row>
          <Table.Cell colspan={6}>
            <p class={styles.stateMessage}>{locale.noMembersLabel}</p>
          </Table.Cell>
        </Table.Row>
      {/if}
    </Table.Body>
  </Table.Root>
</div>

<InviteDialog
  bind:isPending={localState.isInvitePending}
  open={localState.isInviteDialogOpened}
  onOpenChange={updateInviteOpen}
/>
<EditDialog
  bind:isPending={localState.isEditPending}
  memberId={localState.editingMemberId}
  open={isMemberEditDialogOpened}
  onOpenChange={updateEditOpen}
/>

<script lang='ts' module>
  const styles = {
    actionsCell: ctw`
      flex
      justify-end
    `,
    actionsHead: ctw`
      text-right
    `,
    avatar: ctw`
      size-9
    `,
    emailLabel: ctw`
      max-w-44
      overflow-hidden
      text-ellipsis
      whitespace-nowrap
    `,
    header: ctw`
      flex
      justify-end
    `,
    menuItem: ctw`
      ${cursorPointer}
    `,
    nameLabel: ctw`
      max-w-32
      overflow-hidden
      text-ellipsis
      whitespace-nowrap
    `,
    srOnly: ctw`
      sr-only
    `,
    stateMessage: ctw`
      py-6
      text-center
      text-sm
      text-muted-foreground
    `,
    status: ctw`
      text-sm
      text-muted-foreground
    `,
    wrapper: ctw`
      flex
      min-w-0
      flex-col
      gap-3
    `,
  } satisfies CtwStyles;
</script>
