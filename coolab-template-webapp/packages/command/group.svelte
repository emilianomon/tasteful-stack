<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { CommandGroup as CommandGroupPrimitive, type GroupProps } from 'cmdk-sv';
  import type { Snippet } from 'svelte';

  let {
    class: className,
    children,
    ...restProps
  }: GroupProps & {
    children?: Snippet;
  } = $props();
</script>
<CommandGroupPrimitive class={ccm(styles.group, className)} {...restProps}>
  {@render children?.()}
</CommandGroupPrimitive>

<script lang='ts' module>
  const styles = {
    group: ctw`
      p-2
      **:data-cmdk-group-heading:px-2
      **:data-cmdk-group-heading:py-1.5
      **:data-cmdk-group-heading:text-xs
      **:data-cmdk-group-heading:font-medium
      **:data-cmdk-group-heading:text-muted-foreground
    `,
  } satisfies CtwStyles;
</script>
