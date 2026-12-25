<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { CommandList as CommandListPrimitive, type ListProps } from 'cmdk-sv';
  import type { Snippet } from 'svelte';

  let {
    class: className,
    children,
    ...restProps
  }: ListProps & {
    children?: Snippet;
  } = $props();
</script>
<CommandListPrimitive class={ccm(styles.list, className)} {...restProps}>
  {@render children?.()}
</CommandListPrimitive>

<script lang='ts' module>
  const styles = {
    list: ctw`
      max-h-[min(420px,60vh)]
      overflow-y-auto
      p-1
      scroll-pbe-[8px]
      scroll-pbs-[8px]
    `,
  } satisfies CtwStyles;
</script>
