<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import type { HTMLAttributes } from 'svelte/elements';

  let { class: className, ...props }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div class={ccm(styles.wrapper, className)} {...props}>
  {@render props.children?.()}
</div>

<script lang='ts' module>
  const styles = {
    wrapper: ctw`
      min-h-dvh
      w-full
      flex
      flex-col
      bg-background
    `,
  } satisfies CtwStyles;
</script>
