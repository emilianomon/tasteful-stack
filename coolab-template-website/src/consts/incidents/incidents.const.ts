type Incidents = ReadonlyArray<{
  affectedFeatures: ReadonlyArray<'api' | 'authentication' | 'notifications' | 'webApp'>;
  events: ReadonlyArray<{
    createdAt: string;
    id: string;
    message: string;
    type: 'identified' | 'info' | 'investigating' | 'monitoring' | 'resolved';
  }>;
  id: string;
  startedAt: string;
  summary: string;
  title: string;
  type: 'critical' | 'info' | 'warning';
}>;

export const incidents: Incidents = [
  {
    affectedFeatures: [
      'api',
      'webApp',
    ],
    events: [
      {
        createdAt: '2026-07-04T17:00:00.000Z',
        id: 'api-latency-investigating',
        message: 'We are investigating slower API responses for some customers.',
        type: 'investigating',
      },
      {
        createdAt: '2026-07-04T18:10:00.000Z',
        id: 'api-latency-identified',
        message: 'The issue has been traced to queue worker saturation.',
        type: 'identified',
      },
      {
        createdAt: '2026-07-04T19:05:00.000Z',
        id: 'api-latency-monitoring',
        message: 'Worker capacity was increased and the queue is recovering.',
        type: 'monitoring',
      },
      {
        createdAt: '2026-07-04T20:00:00.000Z',
        id: 'api-latency-resolved',
        message: 'The backlog cleared and request latency returned to normal levels.',
        type: 'resolved',
      },
    ],
    id: 'api-latency',
    startedAt: '2026-07-04T17:00:00.000Z',
    summary: 'API requests experienced elevated latency while a processing queue recovered.',
    title: 'Elevated API latency',
    type: 'warning',
  },
  {
    affectedFeatures: [
      'notifications',
      'webApp',
    ],
    events: [
      {
        createdAt: '2026-07-01T13:42:00.000Z',
        id: 'notification-delay-investigating',
        message: 'Some customers are receiving notifications later than expected.',
        type: 'investigating',
      },
      {
        createdAt: '2026-07-01T14:22:00.000Z',
        id: 'notification-delay-identified',
        message: 'The issue has been traced to a delivery provider and traffic is being rerouted.',
        type: 'identified',
      },
      {
        createdAt: '2026-07-01T15:10:00.000Z',
        id: 'notification-delay-resolved',
        message: 'Notification delivery has returned to normal.',
        type: 'resolved',
      },
    ],
    id: 'notification-delays',
    startedAt: '2026-07-01T13:42:00.000Z',
    summary: 'Email and in-app notifications were delayed while traffic moved to a healthy provider.',
    title: 'Delayed notifications',
    type: 'critical',
  },
  {
    affectedFeatures: [
      'authentication',
    ],
    events: [
      {
        createdAt: '2026-06-29T02:00:00.000Z',
        id: 'maintenance-started',
        message: 'Scheduled database maintenance is underway.',
        type: 'info',
      },
      {
        createdAt: '2026-06-29T02:25:00.000Z',
        id: 'maintenance-resolved',
        message: 'The maintenance window is complete.',
        type: 'resolved',
      },
    ],
    id: 'scheduled-maintenance-complete',
    startedAt: '2026-06-29T02:00:00.000Z',
    summary: 'A planned maintenance window completed with no customer-facing downtime.',
    title: 'Scheduled database maintenance',
    type: 'info',
  },
];

export const statusReferenceDate = '2026-07-04T12:00:00.000Z';
