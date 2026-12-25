<script lang='ts'>
  import type { SelectSingleRootProps } from 'bits-ui';
  import { Select as SelectPrimitive } from 'bits-ui';

  let {
    open = $bindable(false),
    value = $bindable(),
    ...restProps
  }: SelectSingleRootProps = $props();
</script>

<SelectPrimitive.Root bind:open bind:value {...restProps} />
