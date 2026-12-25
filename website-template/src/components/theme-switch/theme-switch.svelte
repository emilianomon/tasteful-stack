<script lang='ts'>
  import Moon from '@lucide/svelte/icons/moon';
  import Sun from '@lucide/svelte/icons/sun';
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Switch } from '@self/shadcn/components/ui/switch';
  import { AppStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { locale as l } from './theme-switch.locale';

  type Props = {
    class?: string;
  };

  let { class: className }: Props = $props();

  let isDark = $derived(AppStore.theme === 'dark');
  let locale = $derived(l(AppStore.locale));

  function onSwitchChange(checked: boolean) {
    AppStore.setTheme(checked
      ? 'dark'
      : 'light');
  }
</script>

<span class={ccm(styles.wrapper, cursorPointer, className)}>
  <Switch
    aria-label={locale.ariaLabel}
    checked={isDark}
    class={styles.switch}
    onCheckedChange={onSwitchChange}
  />
  <span aria-hidden='true' class={styles.iconWrapper(isDark)}>
    {#if isDark}
      <Moon class={styles.icon} />
    {:else}
      <Sun class={styles.icon} />
    {/if}
  </span>
</span>

<script lang='ts' module>
  const styles = {
    icon: ctw`
      size-3
    `,
    iconWrapper: (checked: boolean) => ctw`
      absolute
      left-px
      top-1/2
      z-10
      flex
      size-4
      -translate-y-1/2
      items-center
      justify-center
      pointer-events-none
      text-foreground
      transition-transform
      duration-200
      ease-in-out

      ${checked ? ctw`
        translate-x-[14px]
      ` : ctw`
        translate-x-0
      `}
    `,
    switch: ctw`
      data-checked:bg-secondary
      focus-visible:border-secondary
      focus-visible:ring-secondary/50
    `,
    wrapper: ctw`
      relative
      inline-flex
      items-center
    `,
  } satisfies CtwStyles;
</script>
