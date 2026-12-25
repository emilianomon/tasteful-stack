<script lang='ts'>
  import Check from '@lucide/svelte/icons/check';
  import CircleAlert from '@lucide/svelte/icons/circle-alert';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { routes, statusReferenceDate } from '@self/consts';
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
    type IncidentType,
    type ServiceFeature,
  } from '@self/stores';

  import { resolve } from '$app/paths';

  import { locale as l } from './uptime.locale';

  type FeatureIncidentSegment = {
    end: number;
    incident: Incident;
    key: string;
    start: number;
  };

  type FeatureTimeline = {
    feature: ServiceFeature;
    segments: Array<FeatureIncidentSegment>;
    statusType: IncidentType | undefined;
    uptimePercentage: string;
  };

  type TimelineRange = {
    end: Date;
    start: Date;
  };

  type TimelineSegmentCandidate = {
    end: number;
    incident: Incident | undefined;
    start: number;
  };

  const dayMilliseconds = 24 * 60 * 60 * 1000;

  const serviceFeatures = [
    'webApp',
    'api',
    'authentication',
    'notifications',
  ] satisfies ReadonlyArray<ServiceFeature>;

  let currentStatusType = $derived(IncidentStore.currentStatusType);
  let featureTimelines = $derived(buildFeatureTimelines(IncidentStore.incidents));
  let locale = $derived(l(AppStore.locale));
  let timelineRange = $derived(resolveTimelineRange());

  function buildFeatureTimelines(incidents: ReadonlyArray<Incident>) {
    return serviceFeatures.map((feature) => buildFeatureTimeline(incidents, feature));
  }

  function buildFeatureTimeline(incidents: ReadonlyArray<Incident>, feature: ServiceFeature) {
    const range = resolveTimelineRange();
    const featureIncidents = incidents.filter((incident) => incidentAffectsFeature(incident, feature));

    return {
      feature,
      segments: buildFeatureIncidentSegments(featureIncidents, range),
      statusType: resolveFeatureStatusType(featureIncidents),
      uptimePercentage: resolveFeatureUptimePercentage(featureIncidents, range),
    } satisfies FeatureTimeline;
  }

  function buildFeatureIncidentSegments(incidents: ReadonlyArray<Incident>, range: TimelineRange) {
    const candidates = buildSegmentCandidates(incidents, range);
    const segments: Array<FeatureIncidentSegment> = [];

    for(const candidate of candidates) {
      if(!candidate.incident || candidate.end <= candidate.start) {
        continue;
      }

      segments.push({
        end: candidate.end,
        incident: candidate.incident,
        key: `${candidate.incident.id}-${candidate.start}-${candidate.end}`,
        start: candidate.start,
      });
    }

    return segments;
  }

  function buildSegmentCandidates(incidents: ReadonlyArray<Incident>, range: TimelineRange) {
    const rangeStart = range.start.getTime();
    const rangeEnd = range.end.getTime();
    const boundaries = collectIncidentBoundaries(incidents, rangeStart, rangeEnd);
    const candidates: Array<TimelineSegmentCandidate> = [];

    for(let index = 0; index < boundaries.length - 1; index += 1) {
      const start = boundaries[index];
      const end = boundaries[index + 1];

      if(start === undefined || end === undefined) {
        continue;
      }

      candidates.push({
        end,
        incident: resolveHighestSeverityIncidentAtRange(incidents, start, end),
        start,
      });
    }

    return candidates;
  }

  function collectIncidentBoundaries(incidents: ReadonlyArray<Incident>, rangeStart: number, rangeEnd: number) {
    const boundaries = [
      rangeStart,
      rangeEnd,
    ];

    for(const incident of incidents) {
      const start = clamp(Date.parse(incident.startedAt), rangeStart, rangeEnd);
      const end = clamp(resolveIncidentEndTime(incident, rangeEnd), rangeStart, rangeEnd);

      if(end > start) {
        boundaries.push(start, end);
      }
    }

    return [...new Set(boundaries)].sort(compareNumbers);
  }

  function resolveHighestSeverityIncidentAtRange(incidents: ReadonlyArray<Incident>, start: number, end: number) {
    const touchingIncidents = incidents.filter((incident) => incidentTouchesRange(incident, start, end));

    return touchingIncidents.reduce(
      (current: Incident | undefined, next) => IncidentStore.resolveHigherSeverityIncident(current, next),
      undefined,
    );
  }

  function incidentTouchesRange(incident: Incident, start: number, end: number) {
    const startedAt = Date.parse(incident.startedAt);
    const incidentEnd = resolveIncidentEndTime(incident, end);

    return startedAt < end && incidentEnd > start;
  }

  function incidentAffectsFeature(incident: Incident, feature: ServiceFeature) {
    return incident.affectedFeatures.some((affectedFeature) => affectedFeature === feature);
  }

  function resolveFeatureStatusType(incidents: ReadonlyArray<Incident>) {
    const activeIncident = incidents.reduce(resolveHigherActiveSeverityIncident, undefined);

    return activeIncident?.type;
  }

  function resolveHigherActiveSeverityIncident(current: Incident | undefined, next: Incident) {
    if(!IncidentStore.isIncidentActive(next)) {
      return current;
    }

    return IncidentStore.resolveHigherSeverityIncident(current, next);
  }

  function resolveFeatureUptimePercentage(incidents: ReadonlyArray<Incident>, range: TimelineRange) {
    const downtimeIncidents = incidents.filter((incident) => incident.type !== 'info');
    const impactedMilliseconds = buildSegmentCandidates(downtimeIncidents, range)
      .reduce(sumImpactedMilliseconds, 0);
    const totalMilliseconds = range.end.getTime() - range.start.getTime();
    const uptime = ((totalMilliseconds - impactedMilliseconds) / totalMilliseconds) * 100;

    return `${uptime.toFixed(2)}%`;
  }

  function sumImpactedMilliseconds(total: number, candidate: TimelineSegmentCandidate) {
    if(!candidate.incident) {
      return total;
    }

    return total + candidate.end - candidate.start;
  }

  function resolveTimelineRange() {
    const end = addUtcDays(startOfUtcDay(new Date(statusReferenceDate)), 1);
    const start = addUtcDays(end, -7);

    return {
      end,
      start,
    } satisfies TimelineRange;
  }

  function resolveSegmentLeft(segment: FeatureIncidentSegment, range: TimelineRange) {
    const rangeStart = range.start.getTime();
    const rangeDuration = range.end.getTime() - rangeStart;

    return `${((segment.start - rangeStart) / rangeDuration) * 100}%`;
  }

  function resolveSegmentWidth(segment: FeatureIncidentSegment, range: TimelineRange) {
    const rangeDuration = range.end.getTime() - range.start.getTime();

    return `${((segment.end - segment.start) / rangeDuration) * 100}%`;
  }

  function resolveIncidentAnchorId(incident: Incident) {
    return `incident-${incident.id}`;
  }

  function resolveIncidentHref(incident: Incident) {
    return `${resolve(routes.serviceStatus)}#${resolveIncidentAnchorId(incident)}`;
  }

  function resolveIncidentEndTime(incident: Incident, fallbackEnd: number) {
    const latestEvent = IncidentStore.resolveLatestIncidentEvent(incident);

    if(latestEvent?.type === 'resolved') {
      return Date.parse(latestEvent.createdAt);
    }

    return fallbackEnd;
  }

  function startOfUtcDay(date: Date) {
    return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  }

  function addUtcDays(date: Date, days: number) {
    return new Date(date.getTime() + (days * dayMilliseconds));
  }

  function clamp(value: number, min: number, max: number) {
    return Math.min(Math.max(value, min), max);
  }

  function compareNumbers(a: number, b: number) {
    return a - b;
  }
</script>

<section class={styles.section} aria-labelledby='service-status-uptime-title'>
  <!-- The href is built from resolve(routes.serviceStatus) plus a semantic fragment. -->
  <!-- eslint-disable svelte/no-navigation-without-resolve -->
  <Card class={styles.card}>
    <CardHeader class={styles.header}>
      <div class={styles.statusSummary}>
        <div class={styles.statusIconWrapper(currentStatusType)}>
          {#if !currentStatusType}
            <Check class={styles.statusIcon} />
          {:else}
            <CircleAlert class={styles.statusIcon} />
          {/if}
        </div>

        <div class={styles.statusCopy}>
          <div class={styles.statusHeading}>
            <CardTitle
              id='service-status-uptime-title'
              class={styles.title}
            >
              {currentStatusType ? locale.statuses[currentStatusType] : locale.title}
            </CardTitle>
            <Badge variant='outline'>
              {locale.labels.sampleStatus}
            </Badge>
          </div>
          <CardDescription class={styles.description}>
            {#if currentStatusType}
              {locale.descriptions.active}
            {:else}
              {locale.descriptions.operational}
            {/if}
          </CardDescription>
        </div>
      </div>
    </CardHeader>

    <CardContent class={styles.content}>
      <div class={styles.sectionHeader}>
        <div>
          <p class={styles.sectionKicker}>{locale.labels.sectionKicker}</p>
          <p class={styles.sectionTitle}>{locale.labels.sectionTitle}</p>
        </div>
        <Badge variant='outline'>{locale.labels.range}</Badge>
      </div>

      <Separator />

      <div class={styles.featureRows}>
        {#each featureTimelines as timeline (timeline.feature)}
          <article class={styles.featureRow}>
            <div class={styles.featureHeader}>
              <h3 class={styles.featureTitle}>
                {locale.features[timeline.feature]}
              </h3>
              <span class={styles.featureStatus(timeline.statusType)}>
                {locale.statuses[timeline.statusType ?? 'operational']}
              </span>
            </div>

            <div
              class={styles.timelineBar}
              aria-label={`${locale.features[timeline.feature]} ${locale.timeline.ariaSuffix}`}
            >
              {#each timeline.segments as segment (segment.key)}
                <a
                  class={styles.timelineIncidentSegment(segment.incident.type)}
                  href={resolveIncidentHref(segment.incident)}
                  style={segment.end === timelineRange.end.getTime()
                    ? `left: ${resolveSegmentLeft(segment, timelineRange)}; right: 0;`
                    : `left: ${resolveSegmentLeft(segment, timelineRange)}; width: ${resolveSegmentWidth(segment, timelineRange)};`}
                  title={`${segment.incident.title}: ${locale.timeline.descriptors[segment.incident.type]}`}
                  aria-label={`${segment.incident.title}: ${locale.timeline.descriptors[segment.incident.type]}`}
                ></a>
              {/each}
            </div>

            <div class={styles.timelineMeta}>
              <span>{locale.labels.timelineStart}</span>
              <span class={styles.uptimeValue}>{timeline.uptimePercentage} {locale.labels.uptime}</span>
              <span>{locale.labels.timelineEnd}</span>
            </div>
          </article>
        {/each}
      </div>
    </CardContent>
  </Card>
  <!-- eslint-enable svelte/no-navigation-without-resolve -->
</section>

<script lang='ts' module>
  const styles = {
    card: ctw`
      gap-0
      min-w-0
      w-full
      overflow-hidden
    `,
    content: ctw`
      grid
      min-w-0
      gap-5
    `,
    description: ctw`
      leading-6
    `,
    featureHeader: ctw`
      flex
      flex-wrap
      items-center
      justify-between
      gap-2
    `,
    featureRow: ctw`
      grid
      min-w-0
      gap-3
      py-1
    `,
    featureRows: ctw`
      grid
      min-w-0
      gap-5
    `,
    featureStatus: (type: Incident['type'] | undefined) => ctw`
      text-sm
      font-medium

      ${type === 'critical' ? ctw`
        text-red-700
        dark:text-red-300
      ` : type === 'info' ? ctw`
        text-blue-700
        dark:text-blue-300
      ` : type === 'warning' ? ctw`
        text-yellow-700
        dark:text-yellow-300
      ` : ctw`
        text-emerald-700
        dark:text-emerald-300
      `}
    `,
    featureTitle: ctw`
      text-base
      font-medium
      tracking-tight
    `,
    header: ctw`
      pb-6
    `,
    section: ctw`
      min-w-0
    `,
    sectionHeader: ctw`
      flex
      flex-wrap
      items-start
      justify-between
      gap-4
    `,
    sectionKicker: ctw`
      text-sm
      text-muted-foreground
    `,
    sectionTitle: ctw`
      mt-1
      text-2xl
      font-medium
      tracking-tight
    `,
    statusCopy: ctw`
      grid
      min-w-0
      gap-2
    `,
    statusHeading: ctw`
      flex
      flex-wrap
      items-center
      gap-3
    `,
    statusIcon: ctw`
      size-5
    `,
    statusIconWrapper: (type: Incident['type'] | undefined) => ctw`
      flex
      size-11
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
      ` : type === 'warning' ? ctw`
        border-yellow-500/25
        bg-yellow-500/10
        text-yellow-700
        dark:text-yellow-300
      ` : ctw`
        border-emerald-500/25
        bg-emerald-500/10
        text-emerald-700
        dark:text-emerald-300
      `}
    `,
    statusSummary: ctw`
      flex
      gap-4
    `,
    timelineBar: ctw`
      relative
      h-6
      overflow-hidden
      rounded-md
      bg-emerald-500
      shadow-inner
    `,
    timelineIncidentSegment: (type: Incident['type']) => ctw`
      absolute
      top-0
      bottom-0
      min-w-px
      outline-none
      transition
      hover:brightness-95
      focus-visible:z-10
      focus-visible:ring-2
      focus-visible:ring-ring
      focus-visible:ring-offset-2
      focus-visible:ring-offset-background

      ${type === 'critical' ? ctw`
        bg-red-500
      ` : type === 'info' ? ctw`
        bg-blue-500
      ` : ctw`
        bg-yellow-500
      `}
    `,
    timelineMeta: ctw`
      grid
      grid-cols-[auto_minmax(0,1fr)_auto]
      items-center
      gap-2
      text-xs
      font-medium
      text-muted-foreground
    `,
    title: ctw`
      text-xl
      font-medium
    `,
    uptimeValue: ctw`
      text-center
      leading-tight
    `,
  } satisfies CtwStyles;
</script>
