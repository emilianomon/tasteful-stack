<script lang='ts'>
  import CircleAlert from '@lucide/svelte/icons/circle-alert';
  import Info from '@lucide/svelte/icons/info';
  import TriangleAlert from '@lucide/svelte/icons/triangle-alert';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Badge } from '@self/shadcn/components/ui/badge';
  import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@self/shadcn/components/ui/card';
  import { Separator } from '@self/shadcn/components/ui/separator';
  import {
    AppStore,
    type Incident,
    IncidentStore,
  } from '@self/stores';

  import { locale as l } from './incidents.locale';

  type IncidentGroup = {
    date: Date;
    incidents: Array<Incident>;
    key: string;
  };

  let groups = $derived(groupIncidents(IncidentStore.incidents));
  let locale = $derived(l(AppStore.locale));
  let groupFormatter = $derived(createGroupFormatter(locale.groupLocaleCode));
  let timeFormatter = $derived(createTimeFormatter(locale.timeLocaleCode));

  function createGroupFormatter(localeCode: string) {
    return new Intl.DateTimeFormat(localeCode, {
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
      year: 'numeric',
    });
  }

  function createTimeFormatter(localeCode: string) {
    return new Intl.DateTimeFormat(localeCode, {
      day: 'numeric',
      hour: '2-digit',
      hour12: false,
      minute: '2-digit',
      month: 'short',
      timeZone: 'UTC',
      timeZoneName: 'short',
    });
  }

  function formatIncidentTimestamp(value: string) {
    return timeFormatter.format(Date.parse(value));
  }

  function groupIncidents(incidents: ReadonlyArray<Incident>) {
    const groups: Array<IncidentGroup> = [];

    for(const incident of sortIncidents(incidents)) {
      const date = startOfUtcDay(new Date(incident.startedAt));
      const key = resolveDayKey(date);
      const existingGroup = groups.find((group) => group.key === key);

      if(existingGroup) {
        existingGroup.incidents.push(incident);
      } else {
        groups.push({
          date,
          incidents: [incident],
          key,
        });
      }
    }

    return groups;
  }

  function sortIncidents(incidents: ReadonlyArray<Incident>) {
    return [...incidents].sort(compareIncidentsByStartDate);
  }

  function compareIncidentsByStartDate(a: Incident, b: Incident) {
    return new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime();
  }

  function startOfUtcDay(date: Date) {
    return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  }

  function resolveDayKey(date: Date) {
    return date.toISOString().slice(0, 10);
  }

  function resolveIncidentAnchorId(incident: Incident) {
    return `incident-${incident.id}`;
  }
</script>

<section class={styles.section} aria-labelledby='service-status-incidents-title'>
  <Card class={styles.card}>
    <CardHeader>
      <CardTitle
        id='service-status-incidents-title'
        class={styles.title}
      >
        {locale.title}
      </CardTitle>
      <CardDescription>
        {locale.description}
      </CardDescription>
    </CardHeader>

    <CardContent class={styles.content}>
      {#each groups as group, groupIndex (group.key)}
        <div class={styles.group}>
          <h3 class={styles.groupTitle}>{groupFormatter.format(group.date)}</h3>

          <div class={styles.incidentList}>
            {#each group.incidents as incident (incident.id)}
              <article
                id={resolveIncidentAnchorId(incident)}
                class={styles.incident}
              >
                <div class={styles.incidentIconWrapper(incident.type)}>
                  {#if incident.type === 'info'}
                    <Info class={styles.incidentIcon} />
                  {:else if incident.type === 'warning'}
                    <TriangleAlert class={styles.incidentIcon} />
                  {:else}
                    <CircleAlert class={styles.incidentIcon} />
                  {/if}
                </div>

                <div class={styles.incidentBody}>
                  <div class={styles.incidentHeader}>
                    <h4 class={styles.incidentTitle}>{incident.title}</h4>
                    <Badge variant={incident.type}>
                      {locale.severity[incident.type]}
                    </Badge>
                  </div>

                  <div class={styles.affectedFeatures}>
                    {#each incident.affectedFeatures as feature (feature)}
                      <Badge variant='outline'>
                        {locale.features[feature]}
                      </Badge>
                    {/each}
                  </div>

                  <p class={styles.incidentSummary}>{incident.summary}</p>

                  <ol class={styles.updates}>
                    {#each incident.events as event (event.id)}
                      <li class={styles.update}>
                        <span class={styles.updateLabel}>
                          {locale.eventTypes[event.type]}
                        </span>
                        <span class={styles.updateMessage}>{event.message}</span>
                        <time
                          class={styles.updateTime}
                          datetime={event.createdAt}
                        >
                          {formatIncidentTimestamp(event.createdAt)}
                        </time>
                      </li>
                    {/each}
                  </ol>
                </div>
              </article>
            {/each}
          </div>
        </div>

        {#if groupIndex < groups.length - 1}
          <Separator />
        {/if}
      {/each}
    </CardContent>
  </Card>
</section>

<script lang='ts' module>
  const styles = {
    affectedFeatures: ctw`
      flex
      flex-wrap
      gap-2
    `,
    card: ctw`
      gap-0
      min-w-0
      w-full
    `,
    content: ctw`
      grid
      min-w-0
      gap-8
    `,
    group: ctw`
      grid
      min-w-0
      gap-5
    `,
    groupTitle: ctw`
      text-sm
      font-medium
      text-muted-foreground
    `,
    incident: ctw`
      flex
      gap-4
      scroll-mt-24
    `,
    incidentBody: ctw`
      grid
      min-w-0
      flex-1
      gap-3
    `,
    incidentHeader: ctw`
      flex
      flex-wrap
      items-center
      gap-2
    `,
    incidentIcon: ctw`
      size-4
    `,
    incidentIconWrapper: (type: Incident['type']) => ctw`
      flex
      size-9
      shrink-0
      items-center
      justify-center
      rounded-lg
      border

      ${type === 'critical' ? ctw`
        border-red-500/25
        bg-red-500/10
        text-red-700
        dark:text-red-300
      ` : type === 'info' ? ctw`
        border-blue-500/25
        bg-blue-500/10
        text-blue-700
        dark:text-blue-300
      ` : ctw`
        border-yellow-500/25
        bg-yellow-500/10
        text-yellow-700
        dark:text-yellow-300
      `}
    `,
    incidentList: ctw`
      grid
      min-w-0
      gap-6
    `,
    incidentSummary: ctw`
      text-sm
      leading-6
      text-muted-foreground
    `,
    incidentTitle: ctw`
      text-base
      font-medium
      tracking-tight
    `,
    section: ctw`
      min-w-0
    `,
    title: ctw`
      text-xl
      font-medium
    `,
    update: ctw`
      grid
      gap-1
      border-l
      pl-3
    `,
    updateLabel: ctw`
      text-sm
      font-medium
    `,
    updateMessage: ctw`
      text-sm
      leading-6
      text-muted-foreground
    `,
    updateTime: ctw`
      text-xs
      text-muted-foreground
    `,
    updates: ctw`
      grid
      gap-3
    `,
  } satisfies CtwStyles;
</script>
