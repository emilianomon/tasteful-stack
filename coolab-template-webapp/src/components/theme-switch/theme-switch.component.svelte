<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { Switch } from '@self/shadcn/components/ui/switch';
  import { AppStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { locale as l } from './theme-switch.component.locale';

  type Props = {
    class?: string;
  };

  let { class: className }: Props = $props();
  let locale = $derived(l(AppStore.state.data.locale));
  let isDark = $derived(AppStore.state.data.theme === 'dark');

  function toggle() {
    AppStore.toggleTheme();
  }
</script>

<span class={ccm(styles.wrapper, className)}>
  <Switch
    aria-label={locale.ariaLabel}
    checked={isDark}
    class={styles.switch}
    onCheckedChange={toggle}
  />
  <span aria-hidden='true' class={styles.iconWrapper({ checked: isDark })}>
    {#if isDark}
      <Icon type='moon' class={styles.icon} />
    {:else}
      <Icon type='sun' class={styles.icon} />
    {/if}
  </span>
</span>

<script lang='ts' module>
  const styles = {
    icon: ctw`
      size-3
    `,
    iconWrapper: (input: { checked: boolean; }) => ctw`
      pointer-events-none
      absolute
      top-1/2
      left-px
      z-10
      flex
      size-4
      -translate-y-1/2
      translate-x-0
      items-center
      justify-center
      text-foreground
      transition-transform
      duration-200
      ease-in-out
      motion-reduce:transition-none
      ${input.checked && ctw`
        translate-x-[14px]
      `}
    `,
    switch: ctw`
      data-checked:bg-secondary
      ${cursorPointer}
    `,
    wrapper: ctw`
      relative
      inline-flex
      items-center
      ${cursorPointer}
    `,
  } satisfies CtwStyles;
</script>
