<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { Button, type ButtonProps } from '@self/shadcn/components/ui/button';

  type Props = ButtonProps & {
    loading: boolean;
  };

  let {
    children,
    disabled,
    loading,
    ...props
  }: Props = $props();
</script>

<Button {...props} aria-busy={loading} disabled={disabled || loading}>
  {@render children?.()}
  {#if loading}
    <span class={styles.loader}>
      <Icon type='loader-circle' />
    </span>
  {/if}
</Button>

<script lang='ts' module>
  const styles = {
    loader: ctw`
      inline-flex
    `,
  } satisfies CtwStyles;
</script>
