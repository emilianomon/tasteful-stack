<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    class: className,
    children,
    ...props
  }: HTMLAttributes<HTMLElement> = $props();
</script>

<main class={ccm(styles.wrapper, className)} {...props}>
  {@render children?.()}
</main>

<script lang='ts' module>
  const styles = {
    wrapper: ctw`
      w-full
      flex
      flex-1
      flex-col
      bg-background
      p-4
    `,
  } satisfies CtwStyles;
</script>
