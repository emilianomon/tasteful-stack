<script lang='ts' module>
  import { cn, type WithElementRef } from '@self/shadcn/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  export type CardProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;
</script>

<script lang='ts'>
  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: CardProps = $props();
</script>

<div
  bind:this={ref}
  data-slot='card'
  class={cn('flex flex-col gap-6 rounded-lg border bg-card py-6 text-card-foreground shadow-2xs', className)}
  {...restProps}
>
  {@render children?.()}
</div>
