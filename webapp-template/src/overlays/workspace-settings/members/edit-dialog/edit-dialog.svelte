<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Button } from '@self/shadcn/components/ui/button';
  import * as Dialog from '@self/shadcn/components/ui/dialog';
  import { Label } from '@self/shadcn/components/ui/label';
  import { AppStore, WorkspaceStore } from '@self/stores';

  import { locale as l } from './edit-dialog.locale';

  type Props = {
    isPending?: boolean;
    memberId?: string;
    onOpenChange: (value: boolean) => void;
    open: boolean;
  };

  const roles: Array<'owner' | 'admin' | 'member'> = [ 'owner', 'admin', 'member' ];

  let { isPending = $bindable(false), memberId, onOpenChange, open }: Props = $props();
  let role = $state<'owner' | 'admin' | 'member'>('member');
  let member = $derived(WorkspaceStore.selected?.members.find((workspaceMember) => {
    const isEditingMember = workspaceMember.id === memberId;
    return isEditingMember;
  }));

  $effect(() => {
    if(open && member) {
      role = member.role;
    }
  });

  $effect(() => {
    if(!open) {
      role = 'member';
    }
  });

  async function save(event: SubmitEvent) {
    event.preventDefault();

    if(isPending) {
      return;
    }

    if(!member) {
      throw new Error('Member to update is unavailable.');
    }

    isPending = true;

    try {
      await WorkspaceStore.updateMember({
        id: member.id,
        role,
      });

      isPending = false;
      onOpenChange(false);
    } finally {
      isPending = false;
    }
  }

  function updateOpen(value: boolean) {
    if(isPending) {
      return;
    }

    onOpenChange(value);
  }

  function getOpen() {
    return open;
  }

  function cancel() {
    updateOpen(false);
  }

  function prepareSelection(current: 'owner' | 'admin' | 'member') {
    function select() {
      role = current;
    }
    return select;
  }
</script>

<Dialog.Root
  bind:open={getOpen, updateOpen}
>
  <Dialog.Content>
    {@const locale = l(AppStore.state.data.locale)}
    <Dialog.Header>
      <Dialog.Title>{locale.title}</Dialog.Title>
      <Dialog.Description>{locale.description}</Dialog.Description>
    </Dialog.Header>

    <form class={styles.form} onsubmit={save}>
      <div class={styles.formGroup}>
        <Label>{locale.emailLabel}</Label>
        <p class={styles.readOnlyValue}>{member?.email ?? ''}</p>
      </div>

      <div class={styles.formGroup}>
        <Label>{locale.nameLabel}</Label>
        <p class={styles.readOnlyValue}>{member?.name ?? member?.email ?? ''}</p>
      </div>

      <div class={styles.formGroup}>
        <Label>{locale.roleLabel}</Label>
        <div class={styles.roleGroup}>
          {#each roles as currentRole (currentRole)}
            <Button
              aria-pressed={role === currentRole}
              class={styles.roleButton({
                selected: role === currentRole,
              })}
              disabled={isPending}
              onclick={prepareSelection(currentRole)}
              type='button'
              variant='outline'
            >
              {locale.role(currentRole)}
            </Button>
          {/each}
        </div>
      </div>

      <Dialog.Footer>
        <Button
          disabled={isPending}
          onclick={cancel}
          type='button'
          variant='outline'
        >
          {locale.cancelLabel}
        </Button>
        <Button disabled={isPending} type='submit'>{locale.saveLabel}</Button>
      </Dialog.Footer>
    </form>
  </Dialog.Content>
</Dialog.Root>

<script lang='ts' module>
  const styles = {
    form: ctw`
      flex
      flex-col
      gap-4
    `,
    formGroup: ctw`
      flex
      flex-col
      gap-2
    `,
    readOnlyValue: ctw`
      text-sm
      text-muted-foreground
    `,
    roleButton: (input: { selected: boolean; }) => ctw`
      ${input.selected && ctw`
        border-primary
        bg-primary
        text-primary-foreground
        hover:bg-primary/90
        hover:text-primary-foreground
      `}
    `,
    roleGroup: ctw`
      flex
      flex-wrap
      gap-2
    `,
  } satisfies CtwStyles;
</script>
