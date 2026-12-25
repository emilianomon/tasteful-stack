<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Avatar, Icon } from '@self/atoms';
  import { Button } from '@self/shadcn/components/ui/button';
  import { Input } from '@self/shadcn/components/ui/input';
  import { Label } from '@self/shadcn/components/ui/label';
  import { AppStore, WorkspaceStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { WorkspaceSettingsOverlayController } from '../workspace-settings.overlay.controller.svelte';
  import { locale as l } from './general.locale';

  const controller = WorkspaceSettingsOverlayController.get();

  type LocalState = {
    isSaving: boolean;
    name: string;
    picture: string | null;
    pictureInputRef: HTMLInputElement | null;
    selectedPictureFile: File | undefined;
  };
  const localState = $state<LocalState>({
    isSaving: false,
    name: '',
    picture: null,
    pictureInputRef: null,
    selectedPictureFile: undefined,
  });
  let locale = $derived(l(AppStore.state.data.locale));
  let namePlaceholder = $derived(controller.state.data.mode === 'create'
    ? locale.newWorkspacePlaceholder
    : WorkspaceStore.selected?.name ?? locale.newWorkspacePlaceholder);
  let pictureFileLabel = $derived(localState.selectedPictureFile?.name ?? locale.noFileChosen);

  $effect(() => controller.registerGeneral({
    isPending: () => localState.isSaving,
  }));

  $effect(() => {
    if(!controller.state.data.isOpened) {
      return;
    }

    const selected = WorkspaceStore.selected;
    localState.name = controller.state.data.mode === 'create'
      ? ''
      : selected?.name ?? '';
    localState.picture = controller.state.data.mode === 'create'
      ? null
      : selected?.picture ?? null;
    localState.selectedPictureFile = undefined;

    if(localState.pictureInputRef) {
      localState.pictureInputRef.value = '';
    }
  });

  async function save(event: SubmitEvent) {
    event.preventDefault();

    if(localState.isSaving) {
      return;
    }

    const name = localState.name.trim() || namePlaceholder;
    localState.isSaving = true;

    try {
      if(controller.state.data.mode === 'create') {
        await WorkspaceStore.create({
          name,
          picture: localState.picture,
        });
        localState.isSaving = false;
        controller.state.data.mode = 'update';
        return;
      }

      await WorkspaceStore.updateSelected({
        name,
        picture: localState.picture,
      });
      localState.isSaving = false;
      controller.close();
    } finally {
      localState.isSaving = false;
    }
  }

  function selectPicture(event: Event) {
    if(!(event.currentTarget instanceof HTMLInputElement)) {
      throw new Error('Workspace picture input is unavailable.');
    }

    const file = event.currentTarget.files?.[0];

    if(!file) {
      return;
    }

    localState.selectedPictureFile = file;
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      if(typeof reader.result !== 'string') {
        throw new Error('Workspace picture could not be read.');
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

<form class={styles.form} onsubmit={save}>
  <div class={styles.formGroup}>
    <Label for='workspace-settings-picture'>{locale.pictureLabel}</Label>
    <div class={styles.pictureInputWrapper}>
      <Button
        aria-label={locale.choosePictureLabel}
        class={styles.pictureInputButton}
        onclick={openPicturePicker}
        size='icon-lg'
        type='button'
        variant='ghost'
      >
        <Avatar name={localState.name || namePlaceholder} src={localState.picture} type='squared' />
      </Button>
      <Input
        id='workspace-settings-picture'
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
    <Label for='workspace-settings-name'>
      {@const nameLabel = controller.state.data.mode === 'create'
        ? locale.workspaceNameLabel
        : locale.nameLabel}
      {nameLabel}
    </Label>
    <Input
      id='workspace-settings-name'
      bind:value={localState.name}
      placeholder={namePlaceholder}
    />
  </div>

  <div class={styles.actions}>
    <Button disabled={localState.isSaving} type='submit'>
      {controller.state.data.mode === 'create'
        ? locale.createLabel
        : locale.saveLabel}
    </Button>
  </div>
</form>

<script lang='ts' module>
  const styles = {
    actions: ctw`
      flex
      justify-end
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
