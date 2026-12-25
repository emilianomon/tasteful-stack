<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { type CommandProps,CommandRoot as CommandRootPrimitive } from 'cmdk-sv';
  import type { Snippet } from 'svelte';

  let {
    class: className,
    children,
    ...restProps
  }: CommandProps & {
    children?: Snippet;
  } = $props();
</script>

<CommandRootPrimitive class={ccm(className)} {...restProps}>
  {@render children?.()}
</CommandRootPrimitive>
