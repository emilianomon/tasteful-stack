<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Avatar, Icon } from '@self/atoms';
  import { Button } from '@self/shadcn/components/ui/button';
  import * as Dialog from '@self/shadcn/components/ui/dialog';
  import { Input } from '@self/shadcn/components/ui/input';
  import { Label } from '@self/shadcn/components/ui/label';
  import { AppStore, UserStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { ProfileSettingsOverlayController } from './profile-settings.overlay.controller.svelte';
  import { locale as l } from './profile-settings.overlay.locale';

  const controller = ProfileSettingsOverlayController.get();

  type LocalState = {
    name: string;
    picture: string | null;
    pictureInputRef: HTMLInputElement | null;
    selectedPictureFile: File | undefined;
  };
  const localState = $state<LocalState>({
    name: '',
    picture: null,
    pictureInputRef: null,
    selectedPictureFile: undefined,
  });

  $effect(() => {
    if(!controller.state.data.isOpened) {
      return;
    }

    localState.name = UserStore.state.data.name;
    localState.picture = UserStore.state.data.picture;
    localState.selectedPictureFile = undefined;

    if(localState.pictureInputRef) {
      localState.pictureInputRef.value = '';
    }
  });

  function save(event: SubmitEvent) {
    event.preventDefault();
    const name = localState.name.trim();
    UserStore.state.batch(data => {
      data.name = name;
      data.picture = localState.picture;
    });
    controller.state.data.isOpened = false;
  }

  function selectPicture(event: Event) {
    if(!(event.currentTarget instanceof HTMLInputElement)) {
      throw new Error('Profile picture input is unavailable.');
    }

    const file = event.currentTarget.files?.[0];

    if(!file) {
      return;
    }

    localState.selectedPictureFile = file;
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      if(typeof reader.result !== 'string') {
        throw new Error('Profile picture could not be read.');
      }

      localState.picture = reader.result;
    });
    reader.readAsDataURL(file);
  }

  function openPicturePicker() {
    if(!localState.pictureInputRef) {
      throw new Error('Picture input is unavailable.');
    }

    localState.pictureInputRef.click();
  }

  function removePicture() {
    localState.picture = null;
    localState.selectedPictureFile = undefined;

    if(localState.pictureInputRef) {
      localState.pictureInputRef.value = '';
    }
  }
</script>

<Dialog.Root bind:open={controller.state.data.isOpened}>
  <Dialog.Content class={styles.content}>
    {@const locale = l(AppStore.state.data.locale)}
    {@const label = localState.name || UserStore.state.data.email}
    {@const pictureFileLabel = localState.selectedPictureFile?.name ?? locale.noFileChosen}
    <Dialog.Header>
      <Dialog.Title>{locale.title}</Dialog.Title>
      <Dialog.Description>{locale.description}</Dialog.Description>
    </Dialog.Header>

    <form class={styles.form} onsubmit={save}>
      <div class={styles.formGroup}>
        <Label for='profile-settings-picture'>{locale.pictureLabel}</Label>
        <div class={styles.pictureInputWrapper}>
          <Button
            aria-label={locale.choosePictureLabel}
            class={styles.pictureInputButton}
            onclick={openPicturePicker}
            size='icon-lg'
            type='button'
            variant='ghost'
          >
            <Avatar name={label} src={localState.picture} type='squared' />
          </Button>
          <Input
            id='profile-settings-picture'
            bind:ref={localState.pictureInputRef}
            accept='image/png,image/jpeg'
            class={styles.pictureInput}
            onchange={selectPicture}
            type='file'
          />
          <button
            class={styles.picturePicker}
            onclick={openPicturePicker}
            type='button'
          >
            {pictureFileLabel}
          </button>
          <Button
            aria-label={locale.removePictureLabel}
            disabled={!localState.picture}
            onclick={removePicture}
            size='icon-sm'
            type='button'
            variant='ghost'
          >
            <Icon type='trash-2' />
          </Button>
        </div>
      </div>

      <div class={styles.formGroup}>
        <Label for='profile-settings-name'>{locale.nameLabel}</Label>
        <Input
          id='profile-settings-name'
          bind:value={localState.name}
          placeholder={locale.namePlaceholder}
        />
      </div>

      <div class={styles.formGroup}>
        <Label for='profile-settings-email'>{locale.emailLabel}</Label>
        <Input id='profile-settings-email' disabled value={UserStore.state.data.email} />
      </div>

      <div class={styles.actions}>
        <Button type='submit'>{locale.saveLabel}</Button>
      </div>
    </form>
  </Dialog.Content>
</Dialog.Root>

<script lang='ts' module>
  const styles = {
    actions: ctw`
      flex
      justify-end
    `,
    content: ctw`
      max-h-[calc(100dvh-2rem)]
      overflow-y-auto
      sm:max-w-2xl
    `,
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
    pictureInput: ctw`
      sr-only
    `,
    pictureInputButton: ctw`
      border-none
    `,
    pictureInputWrapper: ctw`
      flex
      min-w-0
      items-center
      gap-3
      ${cursorPointer}
    `,
    picturePicker: ctw`
      h-8
      min-w-0
      w-0
      flex-1
      overflow-hidden
      rounded-lg
      border
      border-input
      bg-transparent
      px-2.5
      py-1
      text-left
      text-base
      text-ellipsis
      text-foreground
      whitespace-nowrap
      transition-colors
      motion-reduce:transition-none
      outline-none
      focus-visible:border-ring
      focus-visible:ring-3
      focus-visible:ring-ring/50
      md:text-sm
      ${cursorPointer}
    `,
  } satisfies CtwStyles;
</script>
