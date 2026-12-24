<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { PresentationUtil } from '@self/utils';

  type Props = {
    class?: string;
    name: string;
    src?: string | null;
    type: 'rounded' | 'squared';
  };

  let { class: className, name, src, type }: Props = $props();
</script>

<div class={ccm(styles.wrapper({ type }), className)}>
  {#if src}
    <img alt={name} class={styles.image({ type })} {src} />
  {:else}
    {@const initials = PresentationUtil.nameToInitials(name)}
    <span class={styles.label}>{initials}</span>
  {/if}
</div>

<script lang='ts' module>
  const styles = {
    image: (input: { type: 'rounded' | 'squared'; }) => ctw`
      size-full
      object-cover
      ${input.type === 'rounded' && ctw`
        rounded-full
      `}
      ${input.type === 'squared' && ctw`
        rounded-sm
      `}
    `,
    label: ctw`
      text-sm
      font-medium
      leading-none
      text-accent
      select-none
    `,
    wrapper: (input: { type: 'rounded' | 'squared'; }) => ctw`
      flex
      size-9
      shrink-0
      items-center
      justify-center
      overflow-hidden
      bg-sidebar-accent-foreground
      ${input.type === 'rounded' && ctw`
        rounded-full
      `}
      ${input.type === 'squared' && ctw`
        rounded-sm
      `}
    `,
  } satisfies CtwStyles;
</script>
