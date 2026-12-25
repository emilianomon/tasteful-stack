<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Button } from '@self/shadcn/components/ui/button';
  import * as Dialog from '@self/shadcn/components/ui/dialog';
  import { Input } from '@self/shadcn/components/ui/input';
  import { Label } from '@self/shadcn/components/ui/label';
  import { AppStore, WorkspaceStore } from '@self/stores';

  import { locale as l } from './invite-dialog.locale';

  type Props = {
    isPending?: boolean;
    onOpenChange: (value: boolean) => void;
    open: boolean;
  };

  let { isPending = $bindable(false), onOpenChange, open }: Props = $props();
  let email = $state('');

  $effect(() => {
    if(open) {
      email = '';
    }
  });

  async function invite(event: SubmitEvent) {
    event.preventDefault();

    if(isPending) {
      return;
    }

    if(!email.trim()) {
      throw new Error('Member email is required.');
    }

    isPending = true;

    try {
      await WorkspaceStore.addMember({
        email,
      });

      isPending = false;
      email = '';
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

    <form class={styles.form} onsubmit={invite}>
      <div class={styles.formGroup}>
        <Label for='workspace-member-invite-email'>{locale.emailLabel}</Label>
        <Input
          id='workspace-member-invite-email'
          bind:value={email}
          placeholder={locale.placeholder}
          required
          type='email'
        />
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
        <Button disabled={isPending} type='submit'>{locale.inviteLabel}</Button>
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
  } satisfies CtwStyles;
</script>
