<script lang='ts' module>
  import { cn, type WithElementRef } from '@self/shadcn/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  export type CardContentProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;
</script>

<script lang='ts'>
  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: CardContentProps = $props();
</script>

<div
  bind:this={ref}
  data-slot='card-content'
  class={cn('px-6', className)}
  {...restProps}
>
  {@render children?.()}
</div>
