<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import type { HTMLAttributes } from 'svelte/elements';

  type SiriOrbColors = {
    bg: string;
    c1: string;
    c2: string;
    c3: string;
  };

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'style'> & {
    animationDuration?: number;
    colors?: Partial<SiriOrbColors>;
    size?: string;
  };

  const SIZE_THRESHOLD_SMALL = 50;
  const SIZE_THRESHOLD_TINY = 30;
  const SIZE_THRESHOLD_MEDIUM = 100;
  const BLUR_MULTIPLIER_SMALL = 0.008;
  const BLUR_MIN_SMALL = 1;
  const BLUR_MULTIPLIER_LARGE = 0.015;
  const BLUR_MIN_LARGE = 4;
  const CONTRAST_MULTIPLIER_SMALL = 0.004;
  const CONTRAST_MIN_SMALL = 1.2;
  const CONTRAST_MULTIPLIER_LARGE = 0.008;
  const CONTRAST_MIN_LARGE = 1.5;
  const DOT_SIZE_MULTIPLIER_SMALL = 0.004;
  const DOT_SIZE_MIN_SMALL = 0.05;
  const DOT_SIZE_MULTIPLIER_LARGE = 0.008;
  const DOT_SIZE_MIN_LARGE = 0.1;
  const SHADOW_MULTIPLIER_SMALL = 0.004;
  const SHADOW_MIN_SMALL = 0.5;
  const SHADOW_MULTIPLIER_LARGE = 0.008;
  const SHADOW_MIN_LARGE = 2;
  const MASK_RADIUS_TINY = '0%';
  const MASK_RADIUS_SMALL = '5%';
  const MASK_RADIUS_MEDIUM = '15%';
  const MASK_RADIUS_LARGE = '25%';
  const CONTRAST_TINY = 1.1;
  const CONTRAST_MULTIPLIER_FINAL = 1.2;
  const CONTRAST_MIN_FINAL = 1.3;

  const defaultColors = {
    bg: 'var(--muted)',
    c1: 'var(--primary)',
    c2: 'var(--chart-1)',
    c3: 'var(--chart-3)',
  } satisfies SiriOrbColors;

  let {
    'aria-hidden': ariaHidden = true,
    animationDuration = 20,
    class: className,
    colors,
    size = '192px',
    ...props
  }: Props = $props();

  let finalColors = $derived({
    ...defaultColors,
    ...colors,
  });

  let sizeValue = $derived(Number.parseInt(size.replace('px', ''), 10));

  let blurAmount = $derived(
    sizeValue < SIZE_THRESHOLD_SMALL
      ? Math.max(sizeValue * BLUR_MULTIPLIER_SMALL, BLUR_MIN_SMALL)
      : Math.max(sizeValue * BLUR_MULTIPLIER_LARGE, BLUR_MIN_LARGE),
  );

  let contrastAmount = $derived(
    sizeValue < SIZE_THRESHOLD_SMALL
      ? Math.max(sizeValue * CONTRAST_MULTIPLIER_SMALL, CONTRAST_MIN_SMALL)
      : Math.max(sizeValue * CONTRAST_MULTIPLIER_LARGE, CONTRAST_MIN_LARGE),
  );

  let dotSize = $derived(
    sizeValue < SIZE_THRESHOLD_SMALL
      ? Math.max(sizeValue * DOT_SIZE_MULTIPLIER_SMALL, DOT_SIZE_MIN_SMALL)
      : Math.max(sizeValue * DOT_SIZE_MULTIPLIER_LARGE, DOT_SIZE_MIN_LARGE),
  );

  let shadowSpread = $derived(
    sizeValue < SIZE_THRESHOLD_SMALL
      ? Math.max(sizeValue * SHADOW_MULTIPLIER_SMALL, SHADOW_MIN_SMALL)
      : Math.max(sizeValue * SHADOW_MULTIPLIER_LARGE, SHADOW_MIN_LARGE),
  );

  let maskRadius = $derived.by(() => {
    if(sizeValue < SIZE_THRESHOLD_TINY) {
      return MASK_RADIUS_TINY;
    }

    if(sizeValue < SIZE_THRESHOLD_SMALL) {
      return MASK_RADIUS_SMALL;
    }

    if(sizeValue < SIZE_THRESHOLD_MEDIUM) {
      return MASK_RADIUS_MEDIUM;
    }

    return MASK_RADIUS_LARGE;
  });
  let finalContrast = $derived.by(() => {
    if(sizeValue < SIZE_THRESHOLD_TINY) {
      return CONTRAST_TINY;
    }

    if(sizeValue < SIZE_THRESHOLD_SMALL) {
      const contrast = Math.max(
        contrastAmount * CONTRAST_MULTIPLIER_FINAL,
        CONTRAST_MIN_FINAL,
      );
      return contrast;
    }

    return contrastAmount;
  });

  let orbStyle = $derived(`
    width: ${size};
    height: ${size};
    min-width: ${size};
    min-height: ${size};
    --bg: ${finalColors.bg};
    --c1: ${finalColors.c1};
    --c2: ${finalColors.c2};
    --c3: ${finalColors.c3};
    --animation-duration: ${animationDuration}s;
    --blur-amount: ${blurAmount}px;
    --contrast-amount: ${finalContrast};
    --dot-size: ${dotSize}px;
    --shadow-spread: ${shadowSpread}px;
    --mask-radius: ${maskRadius};
  `);
</script>

<div
  aria-hidden={ariaHidden}
  class={ccm(styles.wrapper, className)}
  style={orbStyle}
  {...props}>
</div>

<script lang='ts' module>
  const styles = {
    wrapper: ctw`
      grid
      overflow-hidden
      relative
      rounded-full
      [grid-template-areas:'stack']
    `,
  } satisfies CtwStyles;
</script>

<style>
  @property --angle {
    syntax: '<angle>';
    inherits: false;
    initial-value: 0deg;
  }

  div::before,
  div::after {
    content: '';
    display: block;
    grid-area: stack;
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }

  div::before {
    background:
      conic-gradient(
        from calc(var(--angle) * 2) at 25% 70%,
        var(--c3),
        transparent 20% 80%,
        var(--c3)
      ),
      conic-gradient(
        from calc(var(--angle) * 2) at 45% 75%,
        var(--c2),
        transparent 30% 60%,
        var(--c2)
      ),
      conic-gradient(
        from calc(var(--angle) * -3) at 80% 20%,
        var(--c1),
        transparent 40% 60%,
        var(--c1)
      ),
      conic-gradient(
        from calc(var(--angle) * 2) at 15% 5%,
        var(--c2),
        transparent 10% 90%,
        var(--c2)
      ),
      conic-gradient(
        from calc(var(--angle) * 1) at 20% 80%,
        var(--c1),
        transparent 10% 90%,
        var(--c1)
      ),
      conic-gradient(
        from calc(var(--angle) * -2) at 85% 10%,
        var(--c3),
        transparent 20% 80%,
        var(--c3)
      );
    box-shadow: inset var(--bg) 0 0 var(--shadow-spread)
      calc(var(--shadow-spread) * 0.2);
    filter: blur(var(--blur-amount)) contrast(var(--contrast-amount));
    animation: rotate var(--animation-duration) linear infinite;
  }

  div::after {
    background-image: radial-gradient(
      circle at center,
      var(--bg) var(--dot-size),
      transparent var(--dot-size)
    );
    background-size: calc(var(--dot-size) * 2) calc(var(--dot-size) * 2);
    backdrop-filter: blur(calc(var(--blur-amount) * 2))
      contrast(calc(var(--contrast-amount) * 2));
    mix-blend-mode: overlay;
  }

  div[style*='--mask-radius: 0%']::after {
    mask-image: none;
  }

  div:not([style*='--mask-radius: 0%'])::after {
    mask-image: radial-gradient(
      black var(--mask-radius),
      transparent 75%
    );
  }

  @keyframes rotate {
    to {
      --angle: 360deg;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    div::before {
      animation: none;
    }
  }
</style>
