<script lang='ts' module>
  import { cn, type WithElementRef } from '@self/shadcn/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  export type CardHeaderProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;
</script>

<script lang='ts'>
  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: CardHeaderProps = $props();
</script>

<div
  bind:this={ref}
  data-slot='card-header'
  class={cn('grid gap-1.5 px-6', className)}
  {...restProps}
>
  {@render children?.()}
</div>
