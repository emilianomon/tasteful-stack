<script lang='ts'>
  import { ArrowDown } from '@lucide/svelte';
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { StartNowButton } from '@self/components/start-now-button';
  import { routes } from '@self/consts';
  import {
    AppStore,
    IncidentStore,
    type IncidentType,
  } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { resolve } from '$app/paths';

  import { locale as l } from './hero.locale';
  import { RotatingSubject } from './rotating-subject';

  let locale = $derived(l(AppStore.locale));
  let statusType = $derived(IncidentStore.currentStatusType);
</script>

<section class={styles.section}>
  <div class={styles.container}>
    <div class={styles.contentWrapper}>
      <div class={styles.content}>
        <a
          href={resolve(routes.serviceStatus)}
          class={ccm(styles.badge, cursorPointer)}
        >
          <span class={styles.badgeDot(statusType)}></span>
          {locale.statuses[statusType ?? 'operational']}
        </a>

        <div class={styles.copy}>
          <h1 class={styles.heading}>
            {locale.heading}
          </h1>

          <p class={styles.body}>
            {locale.body}<br />
            <span class={styles.subjectLine}>
              <span>{locale.subjectPrefix}</span>
              <RotatingSubject class={styles.subject} />
            </span>
          </p>
        </div>

        <StartNowButton class={styles.cta} />
      </div>
    </div>

    <a
      href={resolve(routes.howItWorks)}
      class={styles.scrollLink}
    >
      {locale.scrollLink}
      <ArrowDown class={styles.icon} />
    </a>
  </div>
</section>

<script lang='ts' module>
  const styles = {
    badge: ctw`
      flex
      items-center
      gap-2
      rounded-full
      border
      border-secondary/20
      bg-background
      px-3
      py-1
      text-xs
      font-medium
      text-muted-foreground
      shadow-2xs
      transition-colors
      outline-none
      hover:border-secondary/35
      hover:text-foreground
      focus-visible:border-secondary
      focus-visible:ring-2
      focus-visible:ring-secondary/50
    `,
    badgeDot: (type: IncidentType | undefined) => ctw`
      size-1.5
      rounded-full

      ${type === 'critical' ? ctw`
        bg-red-500
      ` : type === 'info' ? ctw`
        bg-blue-500
      ` : type === 'warning' ? ctw`
        bg-yellow-500
      ` : ctw`
        bg-emerald-500
      `}
    `,
    body: ctw`
      max-w-2xl
      text-lg
      leading-8
      text-pretty
      text-muted-foreground
      sm:text-xl
    `,
    container: ctw`
      mx-auto
      flex
      min-h-[calc(100dvh-3.5rem)]
      w-full
      max-w-7xl
      flex-col
      px-5
      py-8
      lg:px-8
      lg:py-10
    `,
    content: ctw`
      flex
      max-w-4xl
      flex-col
      items-start
      gap-7
    `,
    contentWrapper: ctw`
      flex
      flex-1
      items-center
      py-8
      lg:py-14
    `,
    copy: ctw`
      flex
      flex-col
      gap-5
    `,
    cta: ctw`
      h-10
      px-4
    `,
    heading: ctw`
      max-w-4xl
      text-4xl
      font-medium
      tracking-tight
      text-balance
      sm:text-4xl
      lg:text-5xl
    `,
    icon: ctw`
      size-4
    `,
    scrollLink: ctw`
      inline-flex
      w-fit
      items-center
      gap-2
      text-sm
      font-medium
      text-muted-foreground
      transition
      hover:text-foreground
    `,
    section: ctw`
      min-h-[calc(100dvh-3.5rem)]
      overflow-hidden
    `,
    subject: ctw`
      ml-1
      font-medium
      text-foreground
      sm:ml-3
    `,
    subjectLine: ctw`
      inline
      sm:inline-flex
      sm:whitespace-nowrap
    `,
  } satisfies CtwStyles;
</script>
