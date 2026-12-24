<script lang='ts'>
  import Globe from '@lucide/svelte/icons/globe';
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { LocaleService } from '@self/services';
  import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
  } from '@self/shadcn/components/ui/select';
  import { AppStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';
  import type { LocaleCode } from '@self/types';

  import { invalidateAll } from '$app/navigation';
  import { resolve } from '$app/paths';

  import { locale as l } from './language-selector.locale';

  type Props = {
    class?: string;
  };

  let { class: className }: Props = $props();

  let locale = $derived(l(AppStore.locale));
  let languageOptions = $derived(locale.options);

  function resolveLocaleLabel(locale: LocaleCode) {
    return languageOptions.find((option) => option.code === locale)?.label ?? languageOptions[0].label;
  }

  async function onLocaleChange(value: string) {
    if(!LocaleService.isValid(value)) {
      return;
    }

    try {
      const response = await fetch(resolve('/api/preferences/locale'), {
        body: JSON.stringify({ locale: value }),
        headers: {
          'content-type': 'application/json',
        },
        method: 'POST',
      });

      if(!response.ok) {
        return;
      }

      AppStore.setLocale(value);
      await invalidateAll();
    } catch {
      return;
    }
  }
</script>

<Select type='single' value={AppStore.locale} onValueChange={onLocaleChange}>
  <SelectTrigger
    aria-label={locale.ariaLabel}
    size='sm'
    class={ccm(styles.trigger, cursorPointer, className)}
  >
    <Globe aria-hidden='true' class={styles.icon} />
    <span data-slot='select-value' class={styles.value}>
      {resolveLocaleLabel(AppStore.locale)}
    </span>
  </SelectTrigger>

  <SelectContent class={styles.content}>
    <SelectGroup>
      {#each languageOptions as option (option.code)}
        <SelectItem value={option.code} label={option.label} class={cursorPointer} />
      {/each}
    </SelectGroup>
  </SelectContent>
</Select>

<script lang='ts' module>
  const styles = {
    content: ctw`
      min-w-20
    `,
    icon: ctw`
      size-3.5
      text-muted-foreground
    `,
    trigger: ctw`
      w-24
      border-border/60
      bg-background/40
      text-[0.7rem]
      font-medium
      text-muted-foreground
      shadow-none
      hover:bg-background/70
      hover:text-foreground
    `,
    value: ctw`
      inline-flex
      items-center
      gap-1.5
    `,
  } satisfies CtwStyles;
</script>
