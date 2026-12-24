<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { ThemeSwitch } from '@self/components';
  import * as Dialog from '@self/shadcn/components/ui/dialog';
  import { Label } from '@self/shadcn/components/ui/label';
  import { AppStore } from '@self/stores';

  import { AccountSettingsOverlayController } from './account-settings.overlay.controller.svelte';
  import { locale as l } from './account-settings.overlay.locale';
  import { LocaleSelector } from './locale-selector';

  const controller = AccountSettingsOverlayController.get();

  function getOpen() {
    return controller.state.data.isOpened;
  }

  function setOpen(value: boolean) {
    controller.state.data.isOpened = value;
  }
</script>

<Dialog.Root
  bind:open={getOpen, setOpen}
>
  <Dialog.Content class={styles.content}>
    {@const locale = l(AppStore.state.data.locale)}
    <Dialog.Header>
      <Dialog.Title>{locale.title}</Dialog.Title>
      <Dialog.Description>{locale.description}</Dialog.Description>
    </Dialog.Header>

    <div class={styles.preferences}>
      <div class={styles.preferenceRow}>
        <Label>{locale.themeLabel}</Label>
        <ThemeSwitch />
      </div>
      <div class={styles.preferenceRow}>
        <Label>{locale.languageLabel}</Label>
        <LocaleSelector />
      </div>
    </div>
  </Dialog.Content>
</Dialog.Root>

<script lang='ts' module>
  const styles = {
    content: ctw`
      max-h-[calc(100dvh-2rem)]
      overflow-y-auto
      sm:max-w-md
    `,
    preferenceRow: ctw`
      flex
      items-center
      justify-between
      gap-3
      rounded-md
      border
      border-border
      px-3
      py-2
    `,
    preferences: ctw`
      flex
      flex-col
      gap-2
    `,
  } satisfies CtwStyles;
</script>
