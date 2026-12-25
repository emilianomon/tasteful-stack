<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Dialog as DialogPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import Overlay from './overlay.svelte';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: DialogPrimitive.ContentProps & {
    children?: Snippet;
  } = $props();
</script>
<DialogPrimitive.Portal>
  <Overlay />
  <DialogPrimitive.Content
    bind:ref
    data-cmdk-dialog
    class={ccm(styles.content, className)}
    {...restProps}
  >
    {@render children?.()}
  </DialogPrimitive.Content>
</DialogPrimitive.Portal>

<script lang='ts' module>
  const styles = {
    content: ctw`
      fixed
      top-[18vh]
      left-1/2
      z-50
      w-[calc(100%-2rem)]
      max-w-xl
      -translate-x-1/2
      overflow-hidden
      rounded-xl
      bg-popover
      text-popover-foreground
      ring-1
      ring-foreground/10
      shadow-2xl
      outline-none
      data-open:animate-in
      data-closed:animate-out
      data-closed:fade-out-0
      data-open:fade-in-0
      data-closed:zoom-out-95
      data-open:zoom-in-95
      duration-100
      motion-reduce:animate-none
    `,
  } satisfies CtwStyles;
</script>
